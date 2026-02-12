import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import StatsCards from "./StatsCards";
import NextEventCard from "./NextEventCard";
import TeamCard from "./TeamCard";
import UpcomingEvents from "@/components/UpcomingEvents";
import { Suspense } from "react";

export default async function UserDashboard() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login");

  const { count } = await supabase
    .from("registrations")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id);

  return (
    <div className="space-y-8">

      <h1 className="text-3xl font-bold">
        Dashboard
      </h1>

      {/* Main Layout */}
      <div className="grid lg:grid-cols-3 gap-8">

        {/* LEFT SIDE */}
        <div className="lg:col-span-1 space-y-6">

          <StatsCards count={count ?? 0} />

          <NextEventCard userId={user.id} />

          <TeamCard userId={user.id} />

        </div>

        {/* RIGHT SIDE */}
        <div className="lg:col-span-2">

          <h2 className="text-xl font-semibold mb-4">
            Upcoming Events
          </h2>

          <Suspense fallback={<p>Loading events...</p>}>
            <UpcomingEvents userId={user.id} />
          </Suspense>

        </div>

      </div>

    </div>
  );
}
