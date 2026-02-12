import { createClient } from "@/lib/supabase/server";
import EventDetails from "@/components/EventDetails";

export default async function EventLoader({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;

  const supabase = await createClient();

  // 1. Fetch Event
  const { data: event, error } = await supabase
    .from("events")
    .select("*")
    .eq("id", eventId)
    .single();

  if (error || !event) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black text-white">
        <p>Event not found</p>
      </div>
    );
  }

  // ------------------------------
  // DATE OVERRIDES REMOVED
  // ------------------------------

  // --- TESTING: FORCE ROUND 2 ---
  // event.current_round = 'Round 2';
  // ------------------------------

  // 2. Fetch User & Profile (MOVED TO CLIENT)
  // We no longer fetch user/registration on the server to prevent blocking navigation.
  const user = null;
  const profile = null;
  const isRegistered = false;
  const registration = null;

  /*
  // OLD SERVER-SIDE LOGIC REMOVED
  const { data: { user } } = await supabase.auth.getUser();
  ...
  */

  return (
    <EventDetails
      event={event}
      user={user}
      profile={profile}
      isRegistered={isRegistered}
      registration={registration}
      teamCode={(profile as any)?.team_code}
    />
  );
}
