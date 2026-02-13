import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { AlertTriangle, ChevronRight } from "lucide-react";

export default async function OnboardingAlert() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, phone, college_name")
    .eq("id", user.id)
    .single();

  const isComplete =
    profile && profile.full_name && profile.phone && profile.college_name;

  if (isComplete) return null;

  return (
    <div className="w-full bg-[#EDCBA8]/5 border-b border-[#EDCBA8]/10 backdrop-blur-md sticky top-20 z-40 animate-in slide-in-from-top duration-500">
      <div className="max-w-6xl mx-auto px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#EDCBA8]/10 flex items-center justify-center text-[#EDCBA8]">
            <AlertTriangle size={16} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#EDCBA8]">Action Required</span>
            <span className="text-xs text-[#94A3B8] font-medium">Profile Incomplete: Event registration is currently locked.</span>
          </div>
        </div>

        <Link
          href="/onboarding"
          className="group relative overflow-hidden rounded-xl active:scale-[0.98] transition-all duration-300 w-full sm:w-auto"
        >
          <div className="absolute inset-0 bg-[#EDCBA8] group-hover:bg-[#f2dbbe] transition-colors duration-300"></div>
          <div className="relative py-2 px-6 flex items-center justify-center gap-2 text-black font-black text-[10px] uppercase tracking-widest">
            <span>Complete Setup</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </div>
    </div>
  );
}