import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { LogoutButton } from "./logout-button";
import { User, LogIn, UserPlus } from "lucide-react";

export async function AuthButton() {
  const supabase = await createClient();

  // getClaims is more efficient for just checking auth status
  const { data } = await supabase.auth.getClaims();
  const user = data?.claims;

  return user ? (
    <div className="flex items-center gap-4 animate-in fade-in duration-500">
      <Link href="/protected/dashboard" className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-[#EDCBA8]/5 border border-[#EDCBA8]/10 text-[#EDCBA8] text-[10px] uppercase font-bold tracking-widest hover:bg-[#EDCBA8]/10 transition-all">
        Dashboard
      </Link>
      <Link href="/profile" className="group">
        <div className="w-10 h-10 rounded-full bg-[#1E293B]/50 border border-[#EDCBA8]/20 flex items-center justify-center text-[#EDCBA8] group-hover:border-[#EDCBA8]/50 group-hover:bg-[#EDCBA8]/10 transition-all">
          <User size={18} strokeWidth={1.5} />
        </div>
      </Link>
      <LogoutButton />
    </div>
  ) : (
    <div className="flex items-center gap-3 animate-in fade-in duration-500">
      <Link
        href="/auth/login"
        className="flex items-center gap-2 px-4 py-2 text-[#94A3B8] text-[10px] uppercase font-bold tracking-[0.2em] hover:text-white transition-colors"
      >
        <LogIn size={14} />
        <span className="hidden sm:inline">Sign In</span>
      </Link>
      <Link
        href="/auth/sign-up"
        className="group relative overflow-hidden rounded-xl active:scale-[0.98] transition-all duration-300"
      >
        <div className="absolute inset-0 bg-[#EDCBA8] group-hover:bg-[#f2dbbe] transition-colors duration-300"></div>
        <div className="relative py-2.5 px-6 flex items-center justify-center gap-2 text-black font-black text-[10px] uppercase tracking-widest">
          <UserPlus size={14} />
          <span>Join Now</span>
        </div>
      </Link>
    </div>
  );
}
