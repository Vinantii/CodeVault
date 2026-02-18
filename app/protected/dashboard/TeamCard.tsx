import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

interface TeamCardProps {
  userId: string;
}

export default async function TeamCard({ userId }: TeamCardProps) {
  const supabase = await createClient();

  const { data } = await supabase
    .from("team_members")
    .select("teams (id, team_name)")
    .eq("user_id", userId)
    .single();

  const teamData = data?.teams;
  const team = Array.isArray(teamData) ? teamData[0] : teamData;

  return (
    <div className="bg-neutral-900 p-6 rounded-xl">
      <h2 className="text-neutral-400">
        Your Team
      </h2>

      {team ? (
        <Link href={`/protected/team/${team.id}`}>
          <p className="text-xl font-semibold mt-2 hover:underline">
            {team.team_name}
          </p>
        </Link>
      ) : (
        <p className="text-sm text-neutral-500 mt-2">
          Not part of a team yet
        </p>
      )}
    </div>
  );
}