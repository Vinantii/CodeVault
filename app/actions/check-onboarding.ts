"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function checkOnboardingAndRegister(formData: FormData) {
  const supabase = await createClient();

  // 1. Check Auth
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login");

  // 2. Check Profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, phone, college_name")
    .eq("id", user.id)
    .single();

  const isProfileComplete = profile?.full_name && profile?.phone && profile?.college_name;

  if (!isProfileComplete) {
    redirect("/onboarding");
  }

  // 3. Register Logic...
  const eventId = formData.get("eventId") as string;
  const participationType = formData.get("participationType") as string;

  const { error } = await supabase.from("registrations").insert({
    event_id: eventId,
    user_id: user.id,
    registration_type: participationType,
    source: "web",
    status: "confirmed",
  });

  if (error) return { error: error.message };

  revalidatePath("/");
  return { success: true };
}