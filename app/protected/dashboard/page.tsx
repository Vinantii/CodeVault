import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import UserInfoCard from "./UserInfoCard";
import StatsCards from "./StatsCards";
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

          <UserInfoCard userId={user.id} />

          <StatsCards count={count ?? 0} />

        </div>

        {/* RIGHT SIDE */}
        <div className="lg:col-span-2">

          <Suspense fallback={<p>Loading events...</p>}>
            <UpcomingEvents userId={user.id} />
          </Suspense>

        </div>

      </div>

    </div>
  );
}
