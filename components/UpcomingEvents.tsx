import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function UpcomingEvents() {
  const supabase = await createClient();

  const { data: events, error } = await supabase
    .from("events")
    .select("id, name, college_name, registration_start, registration_end, end_datetime")
    .limit(5);

  if (error) {
    console.error("Supabase Error:", error);
    // Don't leak implementation details, check console for error details
    return <p className="text-gray-500">Failed to load events</p>;
  }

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
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold">{event.name}</h3>
              <p className="text-sm text-gray-600">{event.college_name}</p>
            </div>
            <div className="text-right text-xs text-gray-500">
              <p>{event.registration_start ? new Date(event.registration_start).toLocaleDateString() : 'Date TBA'}</p>
              {(event.end_datetime || event.registration_end) && (<p>{new Date(event.end_datetime || event.registration_end).toLocaleDateString()}</p>)}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
