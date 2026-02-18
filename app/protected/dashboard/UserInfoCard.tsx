import { createClient } from "@/lib/supabase/server";
import { User, GraduationCap } from "lucide-react";

type UserInfoCardProps = {
    userId: string;
};

export default async function UserInfoCard({ userId }: UserInfoCardProps) {
    const supabase = await createClient();

    // Fetch user profile data
    const { data: profile } = await supabase
        .from("profiles")
        .select("full_name, department")
        .eq("id", userId)
        .single();

    return (
        <div className="p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-900/90 to-zinc-950/90 backdrop-blur-sm">
            <div className="space-y-4">
                {/* User Name */}
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#EDCBA8]/10 border border-[#EDCBA8]/20">
                        <User className="w-5 h-5 text-[#EDCBA8]" />
                    </div>
                    <div className="flex-1">
                        <p className="text-xs text-zinc-500 uppercase tracking-wide">Name</p>
                        <p className="text-lg font-bold text-white">
                            {profile?.full_name || "User"}
                        </p>
                    </div>
                </div>

                {/* Department */}
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                        <GraduationCap className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div className="flex-1">
                        <p className="text-xs text-zinc-500 uppercase tracking-wide">Department</p>
                        <p className="text-lg font-bold text-white">
                            {profile?.department || "Not specified"}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
