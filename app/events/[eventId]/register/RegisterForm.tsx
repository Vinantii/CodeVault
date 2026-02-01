"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Props = {
  event: any;
};

export default function RegisterForm({ event }: Props) {
  const supabase = createClient();
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  // for events with "both"
  const [registrationMode, setRegistrationMode] =
    useState<"individual" | "team">("individual");

  // team flow
  const [teamAction, setTeamAction] =
    useState<"create" | "join">("create");
  const [teamName, setTeamName] = useState("");
  const [teamId, setTeamId] = useState("");

  const handleRegister = async () => {
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Please login first");
      setLoading(false);
      return;
    }

    /* ---------------------------------
       CASE 1: INDIVIDUAL REGISTRATION
    ---------------------------------- */
    if (
      event.participation_type === "individual" ||
      (event.participation_type === "both" &&
        registrationMode === "individual")
    ) {
      const { error } = await supabase.from("registrations").insert({
        event_id: event.id,
        user_id: user.id,
        registration_type: "individual",
        source: "Website",
      });

      if (error) {
        alert(error.message);
        setLoading(false);
        return;
      }

      router.push(`/events/${event.id}`);
      return;
    }

    /* ---------------------------------
       CASE 2: TEAM REGISTRATION
    ---------------------------------- */

    let finalTeamId: string | null = null;

    // A. CREATE TEAM (leader)
    if (teamAction === "create") {
      if (!teamName) {
        alert("Team name is required");
        setLoading(false);
        return;
      }

      // 1. create team
      const { data: team, error: teamError } = await supabase
        .from("teams")
        .insert({
          event_id: event.id,
          team_name: teamName,
          leader_user_id: user.id,
        })
        .select()
        .single();

      if (teamError) {
        alert(teamError.message);
        setLoading(false);
        return;
      }

      finalTeamId = team.id;

      // 2. add leader to team_members
      await supabase.from("team_members").insert({
        team_id: finalTeamId,
        user_id: user.id,
        role: "leader",
      });

      // 3. create ONE registration for team
      await supabase.from("registrations").insert({
        event_id: event.id,
        user_id: user.id,
        team_id: finalTeamId,
        registration_type: "team",
        source: "Website",
      });
    }

    // B. JOIN TEAM (member)
    if (teamAction === "join") {
      if (!teamId) {
        alert("Team ID is required");
        setLoading(false);
        return;
      }

      finalTeamId = teamId;

      // member only joins team_members
      const { error: joinError } = await supabase
        .from("team_members")
        .insert({
          team_id: finalTeamId,
          user_id: user.id,
          role: "member",
        });

      if (joinError) {
        alert(joinError.message);
        setLoading(false);
        return;
      }
    }

    router.push(`/events/${event.id}`);
  };

  return (
    <div className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">
        Register for {event.name}
      </h1>

      {/* ---------------- BOTH EVENT TYPE ---------------- */}
      {event.participation_type === "both" && (
        <div className="flex gap-4">
          <button
            onClick={() => setRegistrationMode("individual")}
            className={`px-4 py-2 border ${
              registrationMode === "individual"
                ? "bg-black text-white"
                : ""
            }`}
          >
            Individual
          </button>

          <button
            onClick={() => setRegistrationMode("team")}
            className={`px-4 py-2 border ${
              registrationMode === "team"
                ? "bg-black text-white"
                : ""
            }`}
          >
            Team
          </button>
        </div>
      )}

      {/* ---------------- TEAM OPTIONS ---------------- */}
      {(event.participation_type === "team" ||
        (event.participation_type === "both" &&
          registrationMode === "team")) && (
        <>
          <div className="flex gap-4">
            <button
              onClick={() => setTeamAction("create")}
              className={teamAction === "create" ? "font-bold" : ""}
            >
              Create Team
            </button>
            <button
              onClick={() => setTeamAction("join")}
              className={teamAction === "join" ? "font-bold" : ""}
            >
              Join Team
            </button>
          </div>

          {teamAction === "create" ? (
            <input
              placeholder="Team name"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              className="border p-2 w-full"
            />
          ) : (
            <input
              placeholder="Team ID"
              value={teamId}
              onChange={(e) => setTeamId(e.target.value)}
              className="border p-2 w-full"
            />
          )}
        </>
      )}

      <button
        onClick={handleRegister}
        disabled={loading}
        className="bg-black text-white px-6 py-2 rounded"
      >
        {loading ? "Registering…" : "Confirm Registration"}
      </button>
    </div>
  );
}
