import { createClient } from "@/lib/supabase/server";
import RegisterForm from "./RegisterForm";
import { redirect } from "next/navigation";

export default async function RegisterLoader({
  eventId,
}: {
  eventId: string;
}) {
  const supabase = await createClient();

  // 1. Get User
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return redirect("/login");
  }

  // 2. Get Event and Profile in parallel
  const [eventRes, profileRes] = await Promise.all([
    supabase.from("events").select("*").eq("id", eventId).single(),
    supabase.from("profiles").select("*").eq("id", user.id).single(),
  ]);

  if (!eventRes.data) return <div>Event not found</div>;
  if (!profileRes.data) return redirect("/onboarding");

  return <RegisterForm event={eventRes.data} profile={profileRes.data} />;
}
