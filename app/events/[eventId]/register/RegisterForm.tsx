"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { CheckCircle2, Users, User, ArrowRight, Loader2, Trophy, ShieldCheck } from "lucide-react";

type Props = {
  event: any;
  profile: any;
};

export default function RegisterForm({ event, profile }: Props) {
  const supabase = createClient();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [finalTeamCode, setFinalTeamCode] = useState<string | null>(null);
  const [pendingTeamCode, setPendingTeamCode] = useState("");
  const [registerError, setRegisterError] = useState<string | null>(null);

  useEffect(() => {
    // Generate code ONLY on the client to avoid hydration mismatch
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setPendingTeamCode(code);
  }, []);

  // Participation Mode
  const [registrationMode, setRegistrationMode] = useState<"individual" | "team">(
    event.participation_type === "team" ? "team" : "individual"
  );

  // Team Logic
  const [teamAction, setTeamAction] = useState<"create" | "join">("create");
  const [teamName, setTeamName] = useState("");
  const [joinCode, setJoinCode] = useState("");

  // ── Regex validators ──────────────────────────────────────────────────────
  // Team name: letters, numbers, spaces, hyphens — 2 to 30 chars
  const TEAM_NAME_REGEX = /^[a-zA-Z0-9\s\-]{2,30}$/;
  // Join code: exactly 6 alphanumeric chars (upper or lower)
  const JOIN_CODE_REGEX = /^[a-zA-Z0-9]{6}$/;

  const handleRegister = async () => {
    setLoading(true);
    setRegisterError(null);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setRegisterError("Please login first.");
      setLoading(false);
      return;
    }

    // ── Client-side regex validation ──────────────────────────────────────
    if (registrationMode === "team") {
      if (teamAction === "create" && teamName && !TEAM_NAME_REGEX.test(teamName.trim())) {
        setRegisterError("Team name must be 2–30 characters and contain only letters, numbers, spaces, or hyphens.");
        setLoading(false);
        return;
      }
      if (teamAction === "join" && !JOIN_CODE_REGEX.test(joinCode.trim())) {
        setRegisterError("Team code must be exactly 6 alphanumeric characters.");
        setLoading(false);
        return;
      }
    }

    try {
      if (registrationMode === "individual") {
        const { error } = await supabase.from("registrations").insert({
          event_id: event.id,
          user_id: user.id,
          registration_type: "individual",
          source: "Website",
        });
        if (error) throw error;
      } else {
        // TEAM FLOW
        if (teamAction === "create") {
          if (!teamName) throw new Error("Team name is required");
          console.log("code is", pendingTeamCode)
          // 1. Create Team
          const { data: team, error: teamError } = await supabase
            .from("teams")
            .insert({
              event_id: event.id,
              team_name: teamName,
              leader_user_id: user.id,
              team_code: pendingTeamCode,
            })
            .select()
            .single();

          if (teamError) throw teamError;

          // 2. Add Leader
          await supabase.from("team_members").insert({
            team_id: team.id,
            user_id: user.id,
            role: "leader",
          });

          // 3. Register Team
          await supabase.from("registrations").insert({
            event_id: event.id,
            user_id: user.id,
            team_id: team.id,
            registration_type: "team",
            source: "Website",
          });

          setFinalTeamCode(pendingTeamCode);
        } else {
          // JOIN TEAM
          const cleanCode = joinCode.trim().toUpperCase();
          if (!cleanCode) throw new Error("Team code is required");

          console.log("DEBUG: Attempting to join team...");
          console.log("DEBUG: Searching for Code:", cleanCode);
          console.log("DEBUG: In Event ID:", event.id);


          //gpt code here
          const { data: team, error: findError } = await supabase
            .from("teams")
            .select("id, team_name, event_id")
            .ilike("team_code", cleanCode) // case-insensitive match
            .filter("event_id", "eq", event.id) // avoids type mismatch issues
            .limit(1)
            .maybeSingle();

          if (findError) {
            // console.error("DEBUG: Supabase Find Error:", findError);
            throw new Error(`Database error: ${findError.message}`);
          }

          if (!team) {
            console.warn("DEBUG: No team found. Checking if RLS is blocking...");

            // EXTRA DEBUG CHECK (ignore event id)
            const { data: debugTeam } = await supabase
              .from("teams")
              .select("id, event_id")
              .ilike("team_code", cleanCode)
              .limit(1)
              .maybeSingle();

            if (debugTeam) {
              console.error("DEBUG: Team exists but event_id mismatch OR RLS blocking");
              console.error("Team event_id:", debugTeam.event_id);
              console.error("Current event_id:", event.id);
              throw new Error("Team found but belongs to a different event.");
            }

            throw new Error("Invalid team code. Please double check.");
          }

          // 2. Add Member
          const { error: joinError } = await supabase.from("team_members").insert({
            team_id: team.id,
            user_id: user.id,
            role: "member",
          });

          if (joinError) {
            console.error("DEBUG: Join Member Error:", joinError);
            throw joinError;
          }

          // 3. Register (as member)
          await supabase.from("registrations").insert({
            event_id: event.id,
            user_id: user.id,
            team_id: team.id,
            registration_type: "team",
            source: "Website",
          });
        }
      }

      setSuccess(true);
      setTimeout(() => {
        router.push(`/events/${event.id}`);
        router.refresh();
      }, 3000);

    } catch (err: any) {
      setRegisterError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#000000] flex items-center justify-center p-6 relative overflow-hidden">
        {/* --- Background Effects --- */}
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full opacity-[0.06] blur-[120px] pointer-events-none" style={{ background: 'radial-gradient(circle, #6D28D9 0%, transparent 70%)' }}></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full opacity-[0.04] blur-[100px] pointer-events-none" style={{ background: 'radial-gradient(circle, #F39C12 0%, transparent 70%)' }}></div>

        <div className="w-full max-w-xl z-10 animate-in fade-in zoom-in duration-500">
          <div className="bg-[#0D0D10]/95 backdrop-blur-md border border-[#1E293B] rounded-[2.5rem] p-8 md:p-12 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] relative overflow-hidden text-center">

            {/* --- Accenting Line --- */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#EDCBA8]/30 to-transparent"></div>

            <div className="relative mb-8 group inline-block">
              <div className="absolute inset-0 bg-[#EDCBA8]/20 blur-xl rounded-full scale-0 group-hover:scale-110 transition-transform duration-700"></div>
              <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#1E293B] to-[#0D0D10] border border-[#EDCBA8]/20 flex items-center justify-center shadow-2xl mx-auto">
                <CheckCircle2 className="text-[#EDCBA8] w-8 h-8" strokeWidth={1.5} />
              </div>
            </div>

            <h1 className="text-3xl font-bold tracking-tight mb-4 bg-gradient-to-b from-[#EDCBA8] to-[#cba37b] bg-clip-text text-transparent">
              Registration Successful!
            </h1>

            {finalTeamCode && (
              <div className="bg-[#EDCBA8]/5 border border-[#EDCBA8]/20 p-6 rounded-2xl mb-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EDCBA8]/60 mb-2">Your Team Code</p>
                <p className="text-4xl font-mono font-black tracking-widest text-[#EDCBA8] select-all">{finalTeamCode}</p>
                <p className="text-[10px] text-[#94A3B8]/60 mt-4 uppercase tracking-wider">Share this code with your team</p>
              </div>
            )}

            <p className="text-[#94A3B8] text-sm opacity-60">Redirecting you back to event page...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#000000] flex justify-center p-6 relative overflow-hidden selection:bg-[#EDCBA8]/20 selection:text-[#EDCBA8]">
      {/* --- Background Effects --- */}
      <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full opacity-[0.06] blur-[120px] pointer-events-none" style={{ background: 'radial-gradient(circle, #6D28D9 0%, transparent 70%)' }}></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full opacity-[0.04] blur-[100px] pointer-events-none" style={{ background: 'radial-gradient(circle, #F39C12 0%, transparent 70%)' }}></div>

      <div className="w-full max-w-3xl z-10 pb-24">

        <div className="text-center mb-10 pt-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDCBA8]/5 border border-[#EDCBA8]/10 mb-6">
            <div className="w-1 h-1 rounded-full bg-[#EDCBA8] animate-pulse"></div>
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#EDCBA8]">Event Enty</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight mb-3 bg-gradient-to-b from-[#EDCBA8] to-[#cba37b] bg-clip-text text-transparent">
            Complete Registration
          </h1>
          <p className="text-[#94A3B8] text-sm max-w-lg mx-auto leading-relaxed opacity-60">
            Registering for <span className="text-[#EDCBA8]">{event.name}</span>
          </p>
        </div>

        {/* SECTION 1: CONFIRM IDENTITY */}
        <div className="bg-[#0D0D10]/95 backdrop-blur-md border border-[#1E293B] rounded-[2.5rem] p-8 md:p-10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] relative overflow-hidden mb-8">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#EDCBA8]/30 to-transparent"></div>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#EDCBA8]/10 flex items-center justify-center border border-[#EDCBA8]/20 text-[#EDCBA8] font-bold text-sm">1</div>
            <h2 className="text-lg font-bold text-white tracking-tight">Confirm Identity</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoBox label="Full Name" value={profile.full_name} />
            <InfoBox label="College" value={profile.college_name} />
            <InfoBox label="Department" value={profile.department} />
            <InfoBox label="Year of Study" value={`${profile.year_of_study} Year`} />
          </div>
          <p className="text-[10px] text-[#94A3B8]/40 mt-4 uppercase tracking-wider font-medium text-center">
            * Verified from your profile
          </p>
        </div>

        {/* SECTION 2: PARTICIPATION TYPE */}
        <div className="bg-[#0D0D10]/95 backdrop-blur-md border border-[#1E293B] rounded-[2.5rem] p-8 md:p-10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] relative overflow-hidden mb-24">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#EDCBA8]/30 to-transparent"></div>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#EDCBA8]/10 flex items-center justify-center border border-[#EDCBA8]/20 text-[#EDCBA8] font-bold text-sm">2</div>
            <h2 className="text-lg font-bold text-white tracking-tight">Participation Type</h2>
          </div>

          {event.participation_type === "both" ? (
            <div className="grid grid-cols-2 gap-4 mb-8">
              <button
                onClick={() => setRegistrationMode("individual")}
                className={`group flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden ${registrationMode === "individual"
                  ? "border-[#EDCBA8]/50 bg-[#EDCBA8]/5"
                  : "border-[#1E293B] bg-[#000000]/50 hover:border-[#EDCBA8]/30"
                  }`}
              >
                <User size={24} className={`transition-colors duration-300 ${registrationMode === "individual" ? "text-[#EDCBA8]" : "text-[#94A3B8] group-hover:text-[#EDCBA8]"}`} />
                <span className={`font-bold text-sm uppercase tracking-wider transition-colors duration-300 ${registrationMode === "individual" ? "text-white" : "text-[#94A3B8] group-hover:text-white"}`}>Individual</span>
                {registrationMode === "individual" && <div className="absolute inset-0 bg-[#EDCBA8]/5 animate-pulse"></div>}
              </button>

              <button
                onClick={() => setRegistrationMode("team")}
                className={`group flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden ${registrationMode === "team"
                  ? "border-[#EDCBA8]/50 bg-[#EDCBA8]/5"
                  : "border-[#1E293B] bg-[#000000]/50 hover:border-[#EDCBA8]/30"
                  }`}
              >
                <Users size={24} className={`transition-colors duration-300 ${registrationMode === "team" ? "text-[#EDCBA8]" : "text-[#94A3B8] group-hover:text-[#EDCBA8]"}`} />
                <span className={`font-bold text-sm uppercase tracking-wider transition-colors duration-300 ${registrationMode === "team" ? "text-white" : "text-[#94A3B8] group-hover:text-white"}`}>Team</span>
                {registrationMode === "team" && <div className="absolute inset-0 bg-[#EDCBA8]/5 animate-pulse"></div>}
              </button>
            </div>
          ) : (
            <div className="bg-[#EDCBA8]/5 border border-[#EDCBA8]/10 p-4 rounded-xl flex items-center justify-center gap-3 text-sm font-medium text-[#EDCBA8] mb-8">
              {event.participation_type === "individual" ? <User size={18} /> : <Users size={18} />}
              This event only allows <span className="capitalize font-bold underline decoration-[#EDCBA8]/30 underline-offset-4">{event.participation_type}</span> registration.
            </div>
          )}

          {/* TEAM DETAILS FORM */}
          {registrationMode === "team" && (
            <div className="pt-8 border-t border-[#1E293B] animate-in slide-in-from-top-4 duration-500">
              <div className="flex bg-[#000000]/50 p-1 rounded-xl mb-6 border border-[#1E293B]">
                <button
                  onClick={() => setTeamAction("create")}
                  className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest rounded-lg transition-all duration-300 ${teamAction === "create"
                    ? "bg-[#EDCBA8] text-black shadow-lg"
                    : "text-[#94A3B8] hover:text-white hover:bg-[#1E293B]/50"
                    }`}
                >
                  Create Team
                </button>
                <button
                  onClick={() => setTeamAction("join")}
                  className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest rounded-lg transition-all duration-300 ${teamAction === "join"
                    ? "bg-[#EDCBA8] text-black shadow-lg"
                    : "text-[#94A3B8] hover:text-white hover:bg-[#1E293B]/50"
                    }`}
                >
                  Join Team
                </button>
              </div>

              {teamAction === "create" ? (
                <div className="space-y-6">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]/40 ml-1">Team Name</label>
                    <input
                      placeholder="Enter unique team name"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      className="w-full bg-[#000000]/50 border border-[#1E293B] rounded-2xl py-4 px-6 text-white text-sm placeholder-[#94A3B8]/10 focus:outline-none focus:border-[#EDCBA8]/30 focus:ring-4 focus:ring-[#EDCBA8]/5 transition-all"
                    />
                    <p className="text-[10px] text-[#94A3B8]/40 ml-1 pt-1">* You will become the Team Leader</p>
                  </div>

                  <div className="p-6 bg-[#EDCBA8]/5 border border-[#EDCBA8]/10 rounded-2xl relative overflow-hidden group">
                    <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#EDCBA8]/10 rounded-full blur-2xl group-hover:bg-[#EDCBA8]/20 transition-colors"></div>
                    <p className="text-[10px] uppercase font-bold text-[#EDCBA8] tracking-widest mb-2 relative z-10">Your Unique Team Code</p>
                    <p className="text-3xl font-mono font-black tracking-[0.2em] text-[#EDCBA8] relative z-10">{pendingTeamCode}</p>
                    <p className="text-[10px] text-[#94A3B8]/60 mt-2 uppercase tracking-wider relative z-10">Share this code to invite members</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]/40 ml-1">Team Code</label>
                    <div className="relative">
                      <input
                        placeholder="XXXXXX"
                        value={joinCode}
                        onChange={(e) => setJoinCode(e.target.value)}
                        maxLength={6}
                        className="w-full bg-[#000000]/50 border border-[#1E293B] rounded-2xl py-4 px-6 text-white text-lg font-mono tracking-[0.5em] text-center placeholder-[#94A3B8]/10 focus:outline-none focus:border-[#EDCBA8]/30 focus:ring-4 focus:ring-[#EDCBA8]/5 transition-all uppercase"
                      />
                      <ShieldCheck className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8]/20" />
                    </div>
                    <p className="text-[10px] text-[#94A3B8]/40 ml-1 pt-1 text-center uppercase tracking-wider">Ask your team leader for the 6-digit code</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* FOOTER ACTION */}
        <div className="fixed bottom-8 left-0 right-0 px-6 flex justify-center z-50 pointer-events-none">
          <div className="w-full max-w-2xl pointer-events-auto">
            {registerError && (
              <div className="mb-3 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] text-center font-medium animate-in fade-in slide-in-from-top-2">
                {registerError}
              </div>
            )}
            <button
              onClick={handleRegister}
              disabled={loading}
              className="w-full group relative overflow-hidden rounded-2xl transition-all duration-300 active:scale-[0.98] disabled:opacity-50 shadow-[0_20px_40px_-10px_rgba(237,203,168,0.2)]"
            >
              <div className="absolute inset-0 bg-[#EDCBA8] group-hover:bg-[#f2dbbe] transition-colors duration-300"></div>
              <div className="relative py-5 px-6 flex items-center justify-center gap-3 text-black font-black text-sm uppercase tracking-widest">
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm Registration</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </div>
            </button>
            <p className="text-[9px] text-[#94A3B8]/40 text-center mt-3 uppercase tracking-widest font-medium">By registering, you agree to the event guidelines</p>
          </div>
        </div>

      </div>
    </div>
  );
}

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 bg-[#000000]/30 rounded-2xl border border-[#1E293B] group hover:border-[#EDCBA8]/20 transition-colors">
      <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#94A3B8]/40 mb-1.5 group-hover:text-[#EDCBA8]/60 transition-colors">{label}</p>
      <p className="font-medium text-sm text-[#E2E8F0] tracking-wide">{value || "N/A"}</p>
    </div>
  );
}
