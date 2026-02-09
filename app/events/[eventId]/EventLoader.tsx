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

  // 2. Fetch User & Profile
  const { data: { user } } = await supabase.auth.getUser();
  let profile = null;
  let isRegistered = false;
  let registration: any = null;

  if (user) {
    const { data: profileData } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();
    profile = profileData;

    // 3. Check Duplicate Registration
    const { data: reg } = await supabase
      .from("registrations")
      .select("*")
      .eq("event_id", eventId)
      .eq("user_id", user.id)
      .maybeSingle();

    registration = reg;

    // --- DEBUG LOGS ---
    console.log("[DEBUG] Checking registration for:", { eventId, userId: user.id });
    console.log("[DEBUG] Registration found:", registration);
    // -------------------

    isRegistered = !!registration;

    if (registration?.team_id) {
      const { data: team } = await supabase
        .from("teams")
        .select("team_code, round2_qualified")
        .eq("id", registration.team_id)
        .single();

      if (team) {
        (profile as any).team_code = team.team_code;
        (registration as any).round2_qualified = team.round2_qualified;
      }
    }
  }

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
