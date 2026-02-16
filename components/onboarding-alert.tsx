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
    <div className="w-full bg-[#0D0D10]/80 backdrop-blur-xl border-b border-[#EDCBA8]/20 sticky top-[4.5rem] lg:top-[5.5rem] mt-[4.5rem] lg:mt-[5.5rem] z-40 animate-in slide-in-from-top duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="w-10 h-10 rounded-full bg-[#EDCBA8]/10 flex items-center justify-center text-[#EDCBA8] shrink-0 border border-[#EDCBA8]/20">
            <AlertTriangle size={18} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#EDCBA8] mb-0.5">Action Required</span>
            <span className="text-[11px] sm:text-xs text-[#94A3B8] font-medium leading-tight">Profile Incomplete: Event registration is currently locked.</span>
          </div>
        </div>

        <Link
          href="/onboarding"
          className="group relative overflow-hidden rounded-xl active:scale-[0.98] transition-all duration-300 w-full md:w-auto"
        >
          <div className="absolute inset-0 bg-[#EDCBA8] group-hover:bg-[#f2dbbe] transition-colors duration-300"></div>
          <div className="relative py-2.5 px-6 flex items-center justify-center gap-2 text-black font-black text-[11px] uppercase tracking-[0.15em]">
            <span>Complete Setup</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </div>
    </div>
  );
}