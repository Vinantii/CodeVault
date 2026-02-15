import EventCard from "@/components/ui/event-card";
import { createClient } from "@/lib/supabase/server";

const FALLBACK_DESCRIPTION =
  "Details will be shared soon. Tap to view the full event page.";

// Fallback image since @lib/events is no longer used and mode is not fetched in this backend query
const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2";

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
    return (
      <p className="text-[#94A3B8] text-sm italic bg-[#0D0D10]/50 p-4 rounded-xl border border-[#1E293B]">
        No upcoming events scheduled at the moment.
      </p>
    );
  }

  return (
    <section
      id="events"
      data-nav="Events"
      className="scroll-mt-24 py-[16px] sm:py-16 bg-black"
    >
      <h2
        data-nav-marker="Events"
        className="text-4xl font-bold text-center text-white mb-8"
      >
        Upcoming Events
      </h2>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-0 md:gap-x-8 md:gap-y-0 items-stretch">
        {events.map((event) => (
          <EventCard
            key={event.id}
            id={event.id}
            title={event.name}
            description={FALLBACK_DESCRIPTION}
            image={DEFAULT_IMAGE}
            primaryAction="Register"
            secondaryAction="Details"
          />
        ))}
      </div>
    </section>
  );
}