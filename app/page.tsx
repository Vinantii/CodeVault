import { createClient } from "@/lib/supabase/server";
import { Suspense } from "react";
import Link from "next/link";
import { EnvVarWarning } from "@/components/env-var-warning";
import { AuthButton } from "@/components/auth-button";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { hasEnvVars } from "@/lib/utils";
import UpcomingEvents from "@/components/UpcomingEvents";

export default async function Home() {
  const supabase = await createClient();

  // 1. Get User
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let isProfileComplete = false;

  // 2. Check Profile (Only if logged in)
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name, phone, college_name")
      .eq("id", user.id)
      .single();

    isProfileComplete = !!(
      profile &&
      profile.full_name &&
      profile.phone &&
      profile.college_name
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center bg-background text-foreground">
      <div className="flex-1 w-full flex flex-col gap-10 items-center">
        {/* NAV */}
        <nav className="w-full flex justify-center border-b border-b-foreground/10 h-16 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="w-full max-w-5xl flex justify-between items-center p-3 px-5 text-sm">
            <div className="flex gap-5 items-center font-bold text-lg tracking-tight">
              <Link href="/" className="hover:opacity-80 transition-opacity">
                DJS CONSULTING GROUP
              </Link>
            </div>
            <div className="flex items-center gap-4">
              {!hasEnvVars ? (
                <EnvVarWarning />
              ) : (
                <Suspense fallback={<div className="h-8 w-20 bg-muted animate-pulse rounded" />}>
                  <AuthButton />
                </Suspense>
              )}
            </div>
          </div>
        </nav>

        {/* 🚨 ONBOARDING ALERT (Optional) */}
        {user && !isProfileComplete && (
          <div className="w-full bg-yellow-100 dark:bg-yellow-900/30 border-b border-yellow-200 dark:border-yellow-800 p-4 text-center text-sm">
            <p className="text-yellow-800 dark:text-yellow-200">
              ⚠️ Your profile is incomplete. You won't be able to register for events until you finish setup.
              <Link href="/onboarding" className="font-bold underline ml-2 hover:text-yellow-900">
                Complete Setup Now &rarr;
              </Link>
            </p>
          </div>
        )}

        {/* HERO / EVENTS SECTION */}
        <section className="w-full max-w-5xl px-5 flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Upcoming Events
            </h2>
            <p className="text-muted-foreground text-sm md:text-base">
              Register for the latest hackathons, workshops, and competitions.
            </p>
          </div>

          <div className="grid gap-6">
            <Suspense fallback={<p>Loading events...</p>}>
              <UpcomingEvents />
            </Suspense>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="w-full flex flex-col md:flex-row items-center justify-between border-t border-t-foreground/10 max-w-5xl mx-auto p-8 text-xs text-muted-foreground gap-4">
          <p>Powered by Supabase & DCG Tech Team</p>
          <ThemeSwitcher />
        </footer>
      </div>
    </main>
  );
}