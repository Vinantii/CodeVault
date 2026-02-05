"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { CheckCircle2, Users, User, ArrowRight } from "lucide-react";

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

  const handleRegister = async () => {
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      alert("Please login first");
      setLoading(false);
      return;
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
            console.error("DEBUG: Supabase Find Error:", findError);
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

          console.log("DEBUG: Found Team:", team.team_name, "(ID:", team.id, ")");

          //


          // // 1. Find team by code
          // const { data: team, error: findError } = await supabase
          //   .from("teams")
          //   .select("id, team_name")
          //   .eq("team_code", cleanCode)
          //   .eq("event_id", event.id)
          //   .maybeSingle();

          // if (findError) {
          //   console.error("DEBUG: Supabase Find Error:", findError);
          //   throw new Error(`Database error: ${findError.message}`);
          // }

          // if (!team) {
          //   console.warn("DEBUG: No team found matching that code and event ID.");
          //   throw new Error("Invalid team code for this event. Please double check.");
          // }

          // console.log("DEBUG: Found Team:", team.team_name, "(ID:", team.id, ")");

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
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-xl mx-auto p-10 text-center space-y-6 animate-in fade-in zoom-in duration-500">
        <div className="flex justify-center">
          <CheckCircle2 className="w-20 h-20 text-green-500" />
        </div>
        <h1 className="text-3xl font-bold">Registration Successful!</h1>
        {finalTeamCode && (
          <div className="bg-muted p-6 rounded-xl border-2 border-dashed border-primary/20">
            <p className="text-sm text-muted-foreground mb-2">Your Team Code</p>
            <p className="text-4xl font-mono font-black tracking-widest text-primary">{finalTeamCode}</p>
            <p className="text-xs text-muted-foreground mt-4">Share this code with your team members so they can join.</p>
          </div>
        )}
        <p className="text-muted-foreground">Redirecting you back to event page...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8 pb-20">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Complete Registration</h1>
        <p className="text-muted-foreground">Registering for <span className="text-foreground font-semibold">{event.name}</span></p>
      </div>

      {/* SECTION 1: CONFIRM IDENTITY (PRE-FILLED) */}
      <section className="bg-card border rounded-xl p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-primary font-semibold">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">1</div>
          <h2>Confirm Your Information</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <InfoBox label="Full Name" value={profile.full_name} />
          <InfoBox label="College" value={profile.college_name} />
          <InfoBox label="Department" value={profile.department} />
          <InfoBox label="Year of Study" value={`${profile.year_of_study} Year`} />
        </div>
        <p className="text-xs text-muted-foreground pt-2 italic">
          * This information is pulled from your profile. Ensure it is correct.
        </p>
      </section>

      {/* SECTION 2: PARTICIPATION TYPE */}
      <section className="bg-card border rounded-xl p-6 shadow-sm space-y-6">
        <div className="flex items-center gap-2 text-primary font-semibold">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">2</div>
          <h2>Participation Type</h2>
        </div>

        {event.participation_type === "both" ? (
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setRegistrationMode("individual")}
              className={`flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all ${registrationMode === "individual"
                ? "border-primary bg-primary/5 ring-4 ring-primary/10"
                : "border-transparent bg-muted/50 hover:bg-muted"
                }`}
            >
              <User className={registrationMode === "individual" ? "text-primary" : "text-muted-foreground"} />
              <span className="font-semibold">Individual</span>
            </button>
            <button
              onClick={() => setRegistrationMode("team")}
              className={`flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all ${registrationMode === "team"
                ? "border-primary bg-primary/5 ring-4 ring-primary/10"
                : "border-transparent bg-muted/50 hover:bg-muted"
                }`}
            >
              <Users className={registrationMode === "team" ? "text-primary" : "text-muted-foreground"} />
              <span className="font-semibold">Team</span>
            </button>
          </div>
        ) : (
          <div className="bg-muted/50 p-4 rounded-lg flex items-center gap-3 text-sm font-medium">
            {event.participation_type === "individual" ? <User size={18} /> : <Users size={18} />}
            This event only allows <span className="capitalize text-primary">{event.participation_type}</span> registration.
          </div>
        )}

        {/* TEAM DETAILS FORM */}
        {registrationMode === "team" && (
          <div className="pt-4 space-y-6 border-t animate-in slide-in-from-top-4 duration-300">
            <div className="flex bg-muted p-1 rounded-lg">
              <button
                onClick={() => setTeamAction("create")}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${teamAction === "create" ? "bg-background shadow-sm" : "text-muted-foreground"
                  }`}
              >
                Create Team
              </button>
              <button
                onClick={() => setTeamAction("join")}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${teamAction === "join" ? "bg-background shadow-sm" : "text-muted-foreground"
                  }`}
              >
                Join Team
              </button>
            </div>

            {teamAction === "create" ? (
              <div className="space-y-2">
                <label className="text-sm font-medium">Team Name</label>
                <input
                  placeholder="Enter a cool team name"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  className="w-full p-3 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none transition-all"
                />
                <p className="text-xs text-muted-foreground">You will become the Team Leader.</p>
                <div className="mt-4 p-4 bg-primary/5 border border-primary/10 rounded-lg">
                  <p className="text-[10px] uppercase font-bold text-primary mb-1">Your Unique Team Code</p>
                  <p className="text-2xl font-mono font-bold tracking-widest text-primary">{pendingTeamCode}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">Share this with your friends relative to this event.</p>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <label className="text-sm font-medium">Team Code</label>
                <input
                  placeholder="Paste the 6-digit code here"
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value)}
                  className="w-full p-3 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none transition-all uppercase font-mono tracking-widest text-center text-lg"
                />
                <p className="text-xs text-muted-foreground text-center">Ask your team leader for the code.</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* FOOTER ACTION */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-md border-t flex justify-center z-50">
        <div className="w-full max-w-2xl flex justify-between items-center gap-4">
          <div className="hidden md:block">
            <p className="text-xs text-muted-foreground">By registering, you agree to the event terms.</p>
          </div>
          <button
            onClick={handleRegister}
            disabled={loading}
            className="group bg-primary text-primary-foreground px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all shadow-lg hover:shadow-primary/20"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Processing...
              </span>
            ) : (
              <>
                Confirm Registration
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3 bg-muted/30 rounded-lg border border-transparent hover:border-muted-foreground/10 transition-colors">
      <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-1">{label}</p>
      <p className="font-medium text-sm">{value || "N/A"}</p>
    </div>
  );
}
