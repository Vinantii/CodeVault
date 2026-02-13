import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import { ThemeSwitcher } from "@/components/theme-switcher";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  // 1. Check Auth (Security Layer)
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/auth/login");
  }

  return (
    <main className="min-h-screen bg-[#000000] text-foreground">
      <Navbar />

      <div className="flex flex-col items-center">
        <div className="w-full max-w-6xl p-6 py-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
          {children}
        </div>

        <footer className="w-full max-w-6xl mx-auto px-6 py-12 mt-auto border-t border-[#1E293B]/50 flex items-center justify-between text-xs text-[#94A3B8]/60 uppercase tracking-widest font-medium">
          <p>© 2026 DCG Dashboard. Optimized for Growth.</p>
          <div className="flex items-center gap-8">
            <ThemeSwitcher />
          </div>
        </footer>
      </div>
    </main>
  );
}
