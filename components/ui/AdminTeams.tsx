import { createClient } from "@/lib/supabase/server";

export default async function AdminTeams() {
  const supabase = await createClient();

  const { data: teams, error } = await supabase
    .from("teams")
    .select("id, team_name");

  console.log("TEAMS:", teams);

  if (error) {
    return <p>Error loading teams</p>;
  }

  if (!teams || teams.length === 0) {
    return <p className="text-gray-500">No teams found</p>;
  }

  return (
    <ul className="space-y-3">
      {teams.map((team) => (
        <li
          key={team.id}
          className="border rounded-lg p-4 bg-neutral-900 text-white"
        >
          {team.team_name}
        </li>
      ))}

      <div className="text-red-500 text-xl">
    AdminTeams Component Loaded
  </div>
    </ul>
  );
}
