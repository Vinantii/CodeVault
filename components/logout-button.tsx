"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export function LogoutButton() {
  const router = useRouter();

  const logout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <button
      onClick={logout}
      className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#000000]/30 border border-[#EDCBA8]/10 text-[#94A3B8] text-[10px] uppercase font-bold tracking-[0.2em] hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400 transition-all group"
    >
      <LogOut size={14} className="group-hover:-translate-x-0.5 transition-transform" />
      <span className="hidden sm:inline">Logout</span>
    </button>
  );
}
