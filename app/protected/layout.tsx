import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import { ThemeSwitcher } from "@/components/theme-switcher";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#000000] text-foreground">
      <Navbar />
      <Suspense
        fallback={
          <div className="min-h-screen bg-black flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-[#EDCBA8] border-t-transparent rounded-full animate-spin" />
          </div>
        }
      >
        <AuthCheck>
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
        </AuthCheck>
      </Suspense>
    </main>
  );
}

async function AuthCheck({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/auth/login");
  }

  return <>{children}</>;
}