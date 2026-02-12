import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Calendar, MapPin, ArrowRight } from "lucide-react";

export default async function UpcomingEvents() {
  const supabase = await createClient();

  const { data: events, error } = await supabase
    .from("events")
    .select("id, name, college_name, registration_start, registration_end, end_datetime")
    .limit(5);

  if (error) {
    console.error("Supabase Error:", error);
    // Don't leak implementation details, check console for error details
    return <p className="text-[#94A3B8] text-sm italic">Failed to load events</p>;
  }

  console.log("EVENTS:", events);
  if (!events || events.length === 0) {
    return <p className="text-[#94A3B8] text-sm italic bg-[#0D0D10]/50 p-4 rounded-xl border border-[#1E293B]">No upcoming events scheduled at the moment.</p>;
  }

  return (
    <div className="grid gap-4">
      {events.map((event) => (
        <Link
          key={event.id}
          href={`/events/${event.id}`}
          className="group relative overflow-hidden bg-[#0D0D10]/80 border border-[#1E293B] rounded-2xl p-6 transition-all duration-300 hover:border-[#EDCBA8]/30 hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] active:scale-[0.99]"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#EDCBA8]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-x-[-100%] group-hover:translate-x-[100%]"></div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
            <div className="space-y-1">
              <h3 className="font-bold text-white text-lg group-hover:text-[#EDCBA8] transition-colors">{event.name}</h3>
              <div className="flex items-center gap-2 text-[#94A3B8] text-sm">
                <MapPin className="w-3.5 h-3.5" />
                <span>{event.college_name}</span>
              </div>
            </div>

            <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
              <div className="text-right text-xs">
                <div className="flex items-center gap-1.5 text-[#EDCBA8]/80 font-medium mb-1 justify-end">
                  <Calendar className="w-3 h-3" />
                  <span>Start</span>
                </div>
                <p className="text-[#E2E8F0] font-mono">
                  {event.registration_start
                    ? new Date(event.registration_start).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
                    : 'TBA'
                  }
                </p>
              </div>

              <div className="w-8 h-8 rounded-full bg-[#1E293B]/50 flex items-center justify-center text-[#94A3B8] group-hover:bg-[#EDCBA8] group-hover:text-black transition-all transform group-hover:-rotate-45">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
