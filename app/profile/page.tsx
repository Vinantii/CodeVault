import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import UserDashboard from "@/components/user-dashboard";
import AdminDashboard from "@/components/admin-dashboard";

// 1. Isolate the dynamic data fetching
async function ProfileContent() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/auth/login");
    }

    const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

    return profile?.role === 'admin' ? (
        <AdminDashboard />
    ) : (
        <UserDashboard user={user} profile={profile} />
    );
}

// 2. Wrap it in Suspense in the main page
export default function ProfilePage() {
    return (
        <div className="min-h-screen py-10 w-full flex justify-center bg-black text-gray-200">
            <div className="w-full max-w-5xl px-5 flex flex-col gap-8">
                <h1 className="text-3xl font-bold text-white mb-4">My Dashboard</h1>

                {/* Next.js will build the page instantly, and load this dynamically on request */}
                <Suspense fallback={<div className="animate-pulse h-32 bg-neutral-900 rounded-xl"></div>}>
                    <ProfileContent />
                </Suspense>
            </div>
        </div>
    );
}