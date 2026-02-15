import DashboardEvents from "@/components/DashboardEvents";
import { createClient } from "@/lib/supabase/server";

interface UpcomingEventsProps {
  userId?: string;
}

export default async function UpcomingEvents({ userId }: UpcomingEventsProps) {
  const supabase = await createClient();

  const { data: events, error } = await supabase
    .from("events")
    .select("id, name, college_name, registration_start, registration_end, end_datetime")
    .order("registration_start", { ascending: true })
    .limit(6);

  if (error) {
    console.error("Supabase Error:", error);
    return (
      <section className="w-full max-w-7xl mx-auto px-6 py-16">
        <div className="p-8 rounded-2xl border border-white/10 bg-zinc-900/30 backdrop-blur-sm text-center">
          <p className="text-zinc-400 text-sm">Failed to load events</p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-16">
      <DashboardEvents events={events || []} />
    </section>
  );
}
