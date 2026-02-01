import { createClient } from "@/lib/supabase/server";
import EventDetails from "@/components/EventDetails";

export default async function EventLoader({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;

  const supabase = await createClient();

  const { data: event, error } = await supabase
    .from("events")
    .select("*")
    .eq("id", eventId)
    .single();

  if (error || !event) {
    return <div>Event not found</div>;
  }

  return <EventDetails event={event} />;
}
