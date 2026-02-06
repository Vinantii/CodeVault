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

  // Set registration deadline to March 25th, 2026 (Temporary override)
  const extendedDate = new Date("2026-03-25T23:59:59");
  event.registration_end = extendedDate.toISOString();

  // Ensure registration is open immediately
  event.registration_start = new Date("2024-01-01").toISOString();

  // 2. Fetch User & Profile
  const { data: { user } } = await supabase.auth.getUser();
  let profile = null;
  let isRegistered = false;

  if (user) {
    const { data: profileData } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();
    profile = profileData;

    // 3. Check Duplicate Registration
    const { data: registration } = await supabase
      .from("registrations")
      .select("id, team_id")
      .eq("event_id", eventId)
      .eq("user_id", user.id)
      .maybeSingle();

    isRegistered = !!registration;

    if (registration?.team_id) {
      const { data: team } = await supabase
        .from("teams")
        .select("team_code")
        .eq("id", registration.team_id)
        .single();

      if (team) {
        (profile as any).team_code = team.team_code;
      }
    }
  }

  return (
    <EventDetails
      event={event}
      user={user}
      profile={profile}
      isRegistered={isRegistered}
      teamCode={(profile as any)?.team_code}
    />
  );
}
