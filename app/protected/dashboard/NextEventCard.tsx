import { createClient } from "@/lib/supabase/server";

interface NextEventCardProps {
  userId: string;
}

export default async function NextEventCard({ userId }: NextEventCardProps) {
  const supabase = await createClient();

  const { data } = await supabase
    .from("registrations")
    .select(`
      events (
        id,
        name,
        event_date
      )
    `)
    .eq("user_id", userId)
    .order("events(event_date)", { ascending: true })
    .limit(1);

  // Handle the type issue by normalizing it. If TS/Supabase returns an array, grab the first element.
  const eventData = data?.[0]?.events;
  const next = Array.isArray(eventData) ? eventData[0] : eventData;

  return (
    <div className="bg-neutral-900 p-6 rounded-xl">
      <h2 className="text-neutral-400">
        Next Event
      </h2>

      {next ? (
        <p className="text-xl font-semibold mt-2">
          {next.name}
        </p>
      ) : (
        <p className="text-sm text-neutral-500 mt-2">
          No upcoming registrations
        </p>
      )}
    </div>
  );
}