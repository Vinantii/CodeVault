import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function UpcomingEvents() {
  const supabase = await createClient();

  const { data: events } = await supabase
    .from("events")
    .select("id, name, college_name")
    .limit(5);

    console.log("EVENTS:", events);
  if (!events || events.length === 0) {
    return <p className="text-gray-500">No upcoming events</p>;
  }

  return (
    <div className="grid gap-4">
      {events.map((event) => (
        <Link
          key={event.id}
          href={`/events/${event.id}`}
          className="border rounded-lg p-4 hover:bg-gray-50 transition"
        >
          <h3 className="font-semibold">{event.name}</h3>
          <p className="text-sm text-gray-600">{event.college_name}</p>
        </Link>
      ))}
    </div>
  );
}
