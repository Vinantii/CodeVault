"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  Share2,
  Trophy,
  CheckCircle2,
  Mail,
  Phone,
  ArrowRight,
  ArrowLeft,
  Lock,
  Play,
  Upload,
  FileText,
  AlertCircle,
  Trash2
} from "lucide-react";

type Props = {
  event: any;
  user: any;
  profile: any;
  isRegistered: boolean;
  registration?: any;
  teamCode?: string;
};

export default function EventDetails({
  event,
  user: initialUser,
  profile: initialProfile,
  isRegistered: initialIsRegistered,
  registration: initialRegistration,
  teamCode: initialTeamCode
}: Props) {
  // --- CLIENT-SIDE FETCHING ---
  const [user, setUser] = useState(initialUser);
  const [profile, setProfile] = useState(initialProfile);
  const [isRegistered, setIsRegistered] = useState(initialIsRegistered);
  const [registration, setRegistration] = useState(initialRegistration);
  const [teamCode, setTeamCode] = useState(initialTeamCode);
  const [isLoadingUser, setIsLoadingUser] = useState(!initialUser); // If no initial user, we are loading

  useEffect(() => {
    // If we already have user data (e.g. from server in future), skip
    if (initialUser) return;

    const fetchData = async () => {
      setIsLoadingUser(true);
      const supabase = createClient();
      try {
        const { data: { user: fetchedUser } } = await supabase.auth.getUser();
        setUser(fetchedUser);

        if (fetchedUser) {
          // Fetch Profile & Registration
          const [profileResult, registrationResult] = await Promise.all([
            supabase.from("profiles").select("*").eq("id", fetchedUser.id).single(),
            supabase.from("registrations").select("*").eq("event_id", event.id).eq("user_id", fetchedUser.id).maybeSingle()
          ]);

          const fetchedProfile = profileResult.data;
          const fetchedRegistration = registrationResult.data;

          setProfile(fetchedProfile);
          setRegistration(fetchedRegistration);
          setIsRegistered(!!fetchedRegistration);

          if (fetchedRegistration?.team_id) {
            const { data: team } = await supabase
              .from("teams")
              .select("team_code, round2_qualified")
              .eq("id", fetchedRegistration.team_id)
              .single();

            if (team) {
              setTeamCode(team.team_code);
              // Merge qualification status if needed, or handle separately
              // For now, update registration object locally
              setRegistration((prev: any) => ({ ...prev, round2_qualified: team.round2_qualified }));
            }
          }
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setIsLoadingUser(false);
      }
    };

    fetchData();
  }, [initialUser, event.id]);


  // --- DEBUG LOGS ---
  console.log("[DEBUG] EventDetails State:", { isRegistered, isLoadingUser, userId: user?.id });
  // -------------------
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("about");
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleRegister = () => {
    if (isLoadingUser) return; // Prevent action while loading

    // ... existing handleRegister code ...
    // 1. Not Logged In
    if (!user) {
      localStorage.setItem("postLoginRedirect", `/events/${event.id}/register`);
      router.push("/login");
      return;
    }

    // 2. Profile Incomplete
    const isProfileComplete =
      profile &&
      profile.full_name &&
      profile.phone &&
      profile.college_name;

    if (!isProfileComplete) {
      localStorage.setItem("postLoginRedirect", `/events/${event.id}/register`);
      router.push("/onboarding");
      return;
    }

    // 3. Register
    router.push(`/events/${event.id}/register`);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      alert("File is too large. Max 10MB.");
      return;
    }
    setSelectedFile(file);
    // Reset input value so same file can be selected again if needed (though we handle via state)
    e.target.value = "";
  };

  const handleUploadSubmission = async () => {
    if (!selectedFile) return;

    setUploading(true);
    try {
      const supabase = createClient();
      const fileName = `${event.id}/${user.id}/${selectedFile.name}`;

      // A. Upload to Storage
      const { error: uploadError } = await supabase.storage
        .from('presentations')
        .upload(fileName, selectedFile, {
          upsert: true // Allow overwriting if they upload the same file again
        });

      if (uploadError) throw uploadError;

      // B. Get Public URL
      const { data: { publicUrl } } = supabase.storage
        .from('presentations')
        .getPublicUrl(fileName);

      // C. Update Registration
      const { error: updateError } = await supabase
        .from('registrations')
        .update({ submission_url: publicUrl })
        .eq('event_id', event.id)
        .eq('user_id', user.id);

      if (updateError) throw updateError;

      alert("Presentation uploaded successfully!");

      // D. Update Local State
      setRegistration((prev: any) => ({ ...prev, submission_url: publicUrl }));
      setSelectedFile(null); // Clear selection

    } catch (err: any) {
      console.error("Upload failed", err);
      alert(`Upload failed: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteSubmission = async () => {
    if (!confirm("Are you sure you want to delete your submission? This action cannot be undone.")) return;

    setUploading(true);
    try {
      const supabase = createClient();

      // 1. Remove File(s) from Storage
      // We list all files in the user's folder for this event and delete them to ensure no orphans.
      const folderPath = `${event.id}/${user.id}`;
      const { data: files, error: listError } = await supabase.storage
        .from('presentations')
        .list(folderPath);

      if (listError) {
        console.error("Error listing files:", listError);
        // Continue to clear DB even if list fails (user experience priority)
      } else if (files && files.length > 0) {
        const filesToRemove = files.map(f => `${folderPath}/${f.name}`);
        const { error: removeError } = await supabase.storage
          .from('presentations')
          .remove(filesToRemove);

        if (removeError) {
          console.error("Error removing files:", removeError);
          // Continue to clear DB (user experience priority)
        }
      }

      // 2. Update Registration to remove URL
      const { error: updateError } = await supabase
        .from('registrations')
        .update({ submission_url: null })
        .eq('event_id', event.id)
        .eq('user_id', user.id);

      if (updateError) throw updateError;

      // 3. Update Local State
      setRegistration((prev: any) => ({ ...prev, submission_url: null }));
      alert("Submission deleted successfully.");

    } catch (error: any) {
      console.error("Delete error:", error);
      alert(error.message || "Failed to delete submission");
    } finally {
      setUploading(false);
    }
  };

  // ... existing code ...

  const isRegistrationOpen =
    new Date(event.registration_start) <= new Date() &&
    new Date(event.registration_end) >= new Date();

  /* --- ROUND LOGIC HELPERS --- */
  const now = new Date();

  // Round 1 Logic
  const round1End = event.round1_end_datetime ? new Date(event.round1_end_datetime) : null;
  const isRound1Ended = (round1End && now > round1End) ||
    event.current_round === 'Round 2' ||
    event.current_round === 'Round 3' ||
    event.current_round === 'Ended';

  // Fallback to registration end if start_datetime is not set
  const round1Start = event.start_datetime
    ? new Date(event.start_datetime)
    : new Date(event.registration_end);

  const isRound1Live = !isRound1Ended &&
    (event.current_round === 'Round 1' || now >= round1Start);

  // Round 2 Logic
  const round2End = event.round2_end_datetime ? new Date(event.round2_end_datetime) : null;
  const isRound2Ended = (round2End && now > round2End) ||
    event.current_round === 'Round 3' ||
    event.current_round === 'Ended';

  const isRound2Live = !isRound2Ended &&
    (event.current_round === 'Round 2' || isRound1Ended);

  return (
    <div className="min-h-screen bg-black text-gray-200 font-sans selection:bg-white/20">

      {/* 0. NAVIGATION */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-md border-b border-white/10 h-16 flex items-center justify-center">
        <div className="w-full max-w-6xl px-4 md:px-8 flex justify-between items-center">
          <Link href="/" className="font-bold text-lg tracking-tight hover:opacity-80 transition-opacity text-white">
            DJS CONSULTING GROUP
          </Link>

          <Link href="/" className="text-sm font-medium text-gray-400 hover:text-white transition-colors flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Events
          </Link>
        </div>
      </nav>

      {/* 1. HERO SECTION */}
      <div className="relative w-full border-b border-white/10 pt-16">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 via-black to-black opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-800/40 via-transparent to-transparent" />

        <div className="relative max-w-6xl mx-auto px-4 md:px-8 pt-24 pb-12">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Event Logo / Placeholder */}
            <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-zinc-800 to-zinc-950 rounded-2xl flex items-center justify-center border border-white/10 shadow-2xl shrink-0">
              <Trophy className="w-10 h-10 md:w-12 md:h-12 text-white/80" />
            </div>

            <div className="flex-1 space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge>{event.mode}</Badge>
                <Badge variant="outline">{event.participation_type} Participation</Badge>
                {event.registration_fee === 0 ? (
                  <Badge variant="success">Free</Badge>
                ) : (
                  <Badge variant="outline">₹{event.registration_fee}</Badge>
                )}
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                {event.name}
              </h1>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-zinc-900 rounded-full border border-white/5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span>{event.college_name}</span>
                </div>
                <div className="hidden sm:block h-1 w-1 rounded-full bg-zinc-700" />
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-zinc-900 rounded-full border border-white/5">
                    <Calendar className="w-4 h-4" />
                  </div>
                  {/* Hydration fix: Render date only on client */}
                  <span>Updated <ClientDate date={event.updated_at || event.created_at} /></span>
                </div>
              </div>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex flex-col gap-3 min-w-[200px] items-end">
              {isRegistered ? (
                <div className="w-full flex flex-col gap-2">
                  <button disabled className="w-full px-6 py-3 bg-zinc-800 text-green-400 border border-green-900/30 rounded-lg font-medium cursor-not-allowed flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Registered
                  </button>
                  {teamCode && (
                    <div className="text-center p-2 bg-zinc-900/50 border border-white/10 rounded-lg">
                      <p className="text-[10px] uppercase text-zinc-500 font-bold mb-1">Your Team Code</p>
                      <p className="text-lg font-mono font-bold text-white tracking-widest select-all">{teamCode}</p>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={handleRegister}
                  disabled={!isRegistrationOpen || isLoadingUser}
                  className="w-full px-6 py-3 bg-white text-black hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-bold transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)]"
                >
                  {isLoadingUser ? "Checking status..." : !isRegistrationOpen ? "Registration Closed" : "Register Now"}
                </button>
              )}
              {new Date(event.registration_end).getFullYear() !== 2099 && (
                <p className="text-xs text-zinc-500 flex gap-1">
                  Ends by <ClientDate date={event.registration_end} />
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN CONTENT GRID */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* LEFT COLUMN */}
        <div className="lg:col-span-2 space-y-8">

          {/* Custom Tabs */}
          <div className="border-b border-white/10 flex gap-6">
            {["about", "schedule", "contact"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-medium transition-all relative ${activeTab === tab ? "text-white" : "text-gray-500 hover:text-gray-300"
                  }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white shadow-[0_0_10px_white]" />
                )}
              </button>
            ))}
          </div>

          <div className="min-h-[300px] animate-in fade-in slide-in-from-bottom-4 duration-500">
            {activeTab === "about" && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  About the Event
                </h3>
                <div className="prose prose-invert prose-p:text-gray-400 prose-headings:text-white max-w-none whitespace-pre-line leading-relaxed">
                  {event.description || "No description provided for this event."}
                </div>
              </div>
            )}

            {activeTab === "schedule" && (
              <div className="space-y-8">
                <h3 className="text-xl font-bold text-white">Event Timeline & Rounds</h3>

                {/* Timeline with Glowing Segments */}
                <div className="relative ml-3 space-y-0">

                  {/* 1. Registration Opens */}
                  <TimelineSection
                    isLast={false}
                    status={(() => {
                      const startDate = new Date(event.start_datetime || event.registration_start);
                      return now >= startDate ? "completed" : "upcoming";
                    })()}
                    date={event.start_datetime || event.registration_start}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 w-full">
                      <div>
                        <p className="font-semibold text-white">Registration Opens</p>
                        <p className="text-sm text-gray-500">Registration & Confirmations</p>
                      </div>
                      <span className="text-xs text-zinc-500 font-mono min-w-[120px] text-right">
                        <ClientDate
                          date={event.start_datetime || event.registration_start}
                          options={{ month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', timeZoneName: 'short' }}
                        />
                      </span>
                    </div>
                  </TimelineSection>

                  {/* 2. Registration Closes */}
                  <TimelineSection
                    isLast={false}
                    status={
                      (new Date() > new Date(event.registration_end) ||
                        event.current_round === 'Round 1' ||
                        event.current_round === 'Round 2' ||
                        event.current_round === 'Round 3')
                        ? "completed" : "upcoming"
                    }
                    date={event.registration_end}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 w-full">
                      <div>
                        <p className="font-semibold text-gray-300">Registration Closes</p>
                        <p className="text-sm text-gray-500">Last chance to apply</p>
                      </div>
                      <span className="text-xs text-zinc-500 font-mono min-w-[120px] text-right">
                        <ClientDate
                          date={event.registration_end}
                          options={{ month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', timeZoneName: 'short' }}
                        />
                      </span>
                    </div>
                  </TimelineSection>

                  {/* 3. Round 1 */}
                  <TimelineSection
                    isLast={false}
                    status={
                      isRound1Ended
                        ? 'completed'
                        : isRound1Live
                          ? 'current'
                          : 'upcoming'
                    }
                  >
                    <div className="flex flex-col gap-4">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className={`font-bold text-lg ${isRound1Live ? "text-indigo-400" : "text-white"}`}>Round 1: Preliminary Test</h4>
                          {event.round1_end_datetime && (
                            <span className="text-xs text-zinc-500 font-mono mt-1">
                              Ends: <ClientDate date={event.round1_end_datetime} options={{ month: 'short', day: 'numeric', year: 'numeric', timeZoneName: 'short' }} />
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500">MCQ based elimination round</p>
                      </div>

                      {/* Round 1 Action Card */}
                      <div className="p-5 rounded-xl border border-white/10 bg-zinc-900/30 backdrop-blur-sm space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-300 flex items-center gap-2">
                            <FileText className="w-4 h-4 text-indigo-400" />
                            Online MCQ Test
                          </span>
                          {isRound1Ended ? (
                            <Badge variant="outline" className="border-red-500/30 text-red-500">Ended</Badge>
                          ) : isRound1Live ? (
                            <Badge variant="outline" className="border-indigo-500/30 text-indigo-400">Live Now</Badge>
                          ) : null}
                        </div>

                        {isRegistered ? (
                          isRound1Ended ? (
                            <div className="p-3 bg-red-900/10 border border-red-900/20 rounded-lg flex items-center gap-2 text-red-400 text-sm">
                              <Lock className="w-4 h-4" />
                              Round 1 has ended.
                            </div>
                          ) : isRound1Live ? (
                            <a
                              href={event.online_link || "#"}
                              target={event.online_link ? "_blank" : "_self"}
                              rel="noopener noreferrer"
                              className={`w-full inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 ${event.online_link ? "bg-indigo-600 hover:bg-indigo-700 text-white" : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700 cursor-pointer"}`}
                              onClick={(e) => {
                                if (!event.online_link) {
                                  e.preventDefault();
                                  alert("Link will be available soon!");
                                }
                              }}
                            >
                              Start MCQ Test <Play className="w-4 h-4 ml-2 fill-current" />
                            </a>
                          ) : (
                            <div className="p-3 bg-zinc-800/50 rounded-lg flex items-center justify-between text-zinc-500 text-sm">
                              <span>Opens when Round 1 begins</span>
                              <Lock className="w-4 h-4" />
                            </div>
                          )
                        ) : (
                          <div className="text-xs text-zinc-500 italic">Register to participate</div>
                        )}
                      </div>
                    </div>
                  </TimelineSection>


                  {/* 4. Round 2 */}
                  <TimelineSection
                    isLast={false}
                    status={
                      isRound2Ended
                        ? 'completed'
                        : isRound2Live
                          ? 'current'
                          : 'upcoming'
                    }
                  >
                    <div className="flex flex-col gap-4">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className={`font-bold text-lg ${isRound2Live ? "text-purple-400" : "text-white"}`}>Round 2: Presentation</h4>
                          {event.round2_end_datetime && (
                            <span className="text-xs text-zinc-500 font-mono mt-1">
                              Ends: <ClientDate date={event.round2_end_datetime} options={{ month: 'short', day: 'numeric', year: 'numeric', timeZoneName: 'short' }} />
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500">Submit your pitch deck</p>
                      </div>

                      {/* Round 2 Action Card */}
                      <div className="p-5 rounded-xl border border-white/10 bg-zinc-900/30 backdrop-blur-sm space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-300 flex items-center gap-2">
                            <Upload className="w-4 h-4 text-purple-400" />
                            PPT Submission
                          </span>
                          {isRound2Ended ? (
                            <Badge variant="outline" className="border-red-500/30 text-red-500">Ended</Badge>
                          ) : isRound2Live ? (
                            <Badge variant="outline" className="border-purple-500/30 text-purple-400">Live Now</Badge>
                          ) : null}
                        </div>

                        {/* Round 2 Qualification Logic */}
                        {isRegistered ? (
                          (registration?.round2_qualified || (!registration?.team_id && registration?.qualification_status === 'selected')) ? (
                            isRound2Live ? (
                              isRound2Ended ? ( // Should be caught by isRound2Ended above, but logic: live includes !ended
                                <div className="p-3 bg-red-900/10 border border-red-900/20 rounded-lg flex items-center gap-2 text-red-400 text-sm">
                                  <Lock className="w-4 h-4" />
                                  Round 2 has ended.
                                </div>
                              ) : (
                                <div className="w-full space-y-3">
                                  {/* Status / Existing Submission */}
                                  {registration?.submission_url &&
                                    registration.submission_url !== 'not uploaded' &&
                                    registration.submission_url.length > 10 ? (
                                    <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center justify-between text-green-400 text-sm">
                                      <div className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4" />
                                        <span>PPT Submitted</span>
                                      </div>
                                      <div className="flex items-center gap-3">
                                        <a
                                          href={registration.submission_url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="text-xs underline hover:text-green-300"
                                        >
                                          View
                                        </a>
                                        <button
                                          onClick={handleDeleteSubmission}
                                          disabled={uploading}
                                          className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1"
                                          title="Delete Submission"
                                        >
                                          <Trash2 className="w-3 h-3" />
                                        </button>
                                      </div>
                                    </div>
                                  ) : (
                                    <>
                                      {/* Upload Section */}
                                      <div className="relative space-y-3">
                                        {!selectedFile ? (
                                          <>
                                            <input
                                              type="file"
                                              accept=".pdf,.pptx,.ppt"
                                              className="sr-only"
                                              id="ppt-upload"
                                              onChange={handleFileSelect}
                                              disabled={uploading}
                                            />
                                            <label
                                              htmlFor="ppt-upload"
                                              className={`block w-full cursor-pointer hover:opacity-90 active:scale-[0.99] transition-all ${uploading ? 'pointer-events-none opacity-50' : ''}`}
                                            >
                                              <div className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-md h-10 px-4 py-2 flex items-center justify-center transition-colors">
                                                <span className="flex items-center justify-center w-full font-medium text-sm">
                                                  {uploading ? (
                                                    <>Processing... <div className="w-4 h-4 ml-2 border-2 border-white/30 border-t-white rounded-full animate-spin" /></>
                                                  ) : (
                                                    <>Select Presentation <Upload className="w-4 h-4 ml-2" /></>
                                                  )}
                                                </span>
                                              </div>
                                            </label>
                                          </>
                                        ) : (
                                          <div className="p-4 bg-zinc-900 border border-white/10 rounded-lg space-y-3 animate-in fade-in slide-in-from-bottom-2">
                                            <div className="flex items-center gap-3">
                                              <div className="p-2 bg-purple-500/20 rounded text-purple-400">
                                                <FileText className="w-5 h-5" />
                                              </div>
                                              <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-white truncate">{selectedFile.name}</p>
                                                <p className="text-xs text-zinc-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                                              </div>
                                              <button
                                                onClick={() => setSelectedFile(null)}
                                                className="p-1 hover:bg-white/10 rounded text-zinc-400 hover:text-white transition-colors"
                                                title="Remove file"
                                              >
                                                <div className="w-4 h-4 rounded-full border border-current flex items-center justify-center">x</div>
                                              </button>
                                            </div>

                                            <div className="flex gap-3">
                                              <button
                                                onClick={handleUploadSubmission}
                                                disabled={uploading}
                                                className="flex-1 bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-2 rounded-md transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                              >
                                                {uploading ? (
                                                  <>Uploading... <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" /></>
                                                ) : (
                                                  "Submit"
                                                )}
                                              </button>
                                              <button
                                                onClick={() => setSelectedFile(null)}
                                                disabled={uploading}
                                                className="px-4 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-sm font-medium py-2 rounded-md transition-colors"
                                              >
                                                Delete
                                              </button>
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                      <p className="text-[10px] text-zinc-500 text-center">
                                        Max size: 10MB. Formats: PDF, PPTX
                                      </p>
                                    </>
                                  )}
                                </div>
                              )
                            ) : (
                              isRound2Ended ? (
                                <div className="p-3 bg-red-900/10 border border-red-900/20 rounded-lg flex items-center gap-2 text-red-400 text-sm">
                                  <Lock className="w-4 h-4" />
                                  Round 2 has ended.
                                </div>
                              ) : (
                                <div className="p-3 bg-zinc-800/50 rounded-lg flex items-center justify-between text-zinc-500 text-sm">
                                  <span>Round 2 is not active yet</span>
                                  <Lock className="w-4 h-4" />
                                </div>
                              )
                            )
                          ) : (
                            <div className="p-3 bg-red-900/10 border border-red-900/20 rounded-lg flex items-center justify-between text-red-400 text-sm">
                              <span className="flex items-center gap-2">
                                <Lock className="w-4 h-4" />
                                Locked: Not Qualified
                              </span>
                              <Badge variant="outline" className="border-red-500/30 text-red-500 text-[10px] uppercase">
                                Not Qualified
                              </Badge>
                            </div>
                          )
                        ) : (
                          <div className="text-xs text-zinc-500 italic">Register to participate</div>
                        )}

                      </div>
                    </div>
                  </TimelineSection>

                  {/* 5. Event Ends */}
                  <TimelineSection
                    isLast={true}
                    status={
                      event.end_datetime && new Date(event.end_datetime) < now
                        ? "completed"
                        : "upcoming"
                    }
                    date={event.end_datetime}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 w-full">
                      <div>
                        <p className="font-semibold text-gray-300">Event Ends</p>
                        <p className="text-sm text-gray-500">Conclusion and wrapping up</p>
                      </div>
                      <span className="text-xs text-zinc-500 font-mono min-w-[120px] text-right">
                        <ClientDate
                          date={event.end_datetime}
                          options={{ month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', timeZoneName: 'short' }}
                        />
                      </span>
                    </div>
                  </TimelineSection>

                </div>
              </div>
            )}

            {activeTab === "contact" && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-white">Get in Touch</h3>
                <div className="grid gap-4">
                  {event.contact_phones?.map((phone: string, i: number) => (
                    <ContactCard key={i} icon={<Phone className="w-4 h-4" />} label="Phone" value={phone} />
                  ))}
                  {event.contact_emails?.map((email: string, i: number) => (
                    <ContactCard key={i} icon={<Mail className="w-4 h-4" />} label="Email" value={email} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN (SIDEBAR) */}
        <div className="space-y-6">
          <div className="p-6 rounded-xl border border-white/10 bg-zinc-900/30 backdrop-blur-sm space-y-6">
            <h4 className="text-white font-semibold flex items-center gap-2">
              <div className="w-1 h-4 bg-white rounded-full"></div>
              Event Details
            </h4>

            <div className="space-y-4">
              <SidebarRow
                label="Team Size"
                value={
                  event.participation_type === 'individual'
                    ? 'Individual'
                    : (event.min_team_size || event.max_team_size)
                      ? `${event.min_team_size || 1} - ${event.max_team_size} Members`
                      : capitalize(event.participation_type)
                }
                icon={<Users className="w-4 h-4" />}
              />
              <SidebarRow
                label="Venue"
                value={event.mode === 'online' ? 'Online' : event.venue_address}
                icon={<MapPin className="w-4 h-4" />}
              />
              <SidebarRow
                label="Max Participants"
                value={event.max_participants ? event.max_participants.toString() : "Unlimited"}
                icon={<div className="w-4 h-4 rounded-full border border-gray-600 flex items-center justify-center text-[10px]">#</div>}
              />
              <SidebarRow
                label="Registration Fee"
                value={event.registration_fee === 0 ? "Free" : `₹${event.registration_fee}`}
                icon={<div className="w-4 h-4 rounded-full border border-gray-600 flex items-center justify-center text-[10px]">₹</div>}
              />
            </div>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-b from-zinc-900 to-black border border-white/5 text-center space-y-4">
            <h4 className="text-white font-semibold">Share this Event</h4>
            <p className="text-xs text-gray-500">Invite friends to participate</p>
            <button className="w-full py-2.5 rounded-lg border border-white/10 hover:bg-white/5 transition-colors text-sm text-gray-300 flex items-center justify-center gap-2">
              <Share2 className="w-4 h-4" />
              Copy Link
            </button>
          </div>
        </div>

      </div>

      {/* MOBILE FIXED CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-black/80 backdrop-blur-xl border-t border-white/10 md:hidden z-50">
        {isRegistered ? (
          <button disabled className="w-full py-3 bg-zinc-800 text-green-400 border border-green-900/30 rounded-lg font-medium cursor-not-allowed">
            Registered
          </button>
        ) : (
          <button
            onClick={handleRegister}
            disabled={!isRegistrationOpen || isLoadingUser}
            className="w-full py-3 bg-white text-black font-bold rounded-lg shadow-lg disabled:opacity-50"
          >
            {isLoadingUser ? "..." : !isRegistrationOpen ? "Closed" : "Register Now"}
          </button>
        )}
      </div>

    </div>
  );
}


/* --- COMPONENTS --- */

function Badge({ children, variant = "default", className }: { children: React.ReactNode, variant?: "default" | "outline" | "success", className?: string }) {
  const styles = {
    default: "bg-white/10 text-white border-transparent",
    outline: "bg-transparent text-gray-400 border-zinc-700",
    success: "bg-green-500/10 text-green-400 border-green-900/30"
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
}

function Button({ children, className, asChild, ...props }: any) {
  const Comp = asChild ? "span" : "button"; // Simple helper if UI button is missing
  return (
    <Comp className={`inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 ${className}`} {...props}>
      {children}
    </Comp>
  )
}

function TimelineSection({ status, isLast, children, date }: { status: 'upcoming' | 'current' | 'completed', isLast?: boolean, children: any, date?: string }) {
  const isCompleted = status === 'completed';
  const isCurrent = status === 'current';

  return (
    <div className="relative pl-8 pb-12 last:pb-0">
      {/* LINE */}
      {!isLast && (
        <div
          className={`absolute -left-[1px] top-3 bottom-0 w-[2px] ${isCompleted
            ? "bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]"
            : "bg-zinc-800"
            }`}
        />
      )}

      {/* DOT */}
      <div
        className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full border-2 z-10 ${isCompleted || isCurrent
          ? "bg-indigo-500 border-indigo-400 shadow-[0_0_10px_indigo]"
          : "bg-black border-zinc-600"
          }`}
      />

      {children}
    </div>
  );
}

function ContactCard({ icon, label, value }: { icon: any, label: string, value: string }) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-lg bg-zinc-900/50 border border-white/5">
      <div className="p-2 bg-black rounded-lg border border-white/10 text-gray-400">
        {icon}
      </div>
      <div>
        <p className="text-xs text-zinc-500 uppercase tracking-wider font-bold">{label}</p>
        <p className="text-gray-300 font-medium">{value}</p>
      </div>
    </div>
  );
}

function SidebarRow({ label, value, icon }: { label: string, value: string, icon: any }) {
  return (
    <div className="flex items-start gap-3">
      <div className="text-gray-500 mt-1">
        {icon}
      </div>
      <div className="flex-1 flex justify-between items-start border-b border-white/5 pb-2">
        <span className="text-sm text-gray-500 shrink-0 mr-4">{label}</span>
        <span className="text-sm text-gray-300 font-medium text-right break-words max-w-[60%]">{value}</span>
      </div>
    </div>
  );
}

function capitalize(value: string) {
  if (!value) return "";
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function formatParticipation(type: string) {
  if (!type) return "";
  return type.charAt(0).toUpperCase() + type.slice(1);
}

function ClientDate({ date, options }: { date: string, options?: Intl.DateTimeFormatOptions }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <span>Loading...</span>;
  return <span>{new Date(date).toLocaleDateString(undefined, options)}</span>;
}
