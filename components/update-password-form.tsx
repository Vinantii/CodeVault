"use client";

import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Lock, Eye, EyeOff, Loader2, ChevronRight } from "lucide-react";

export function UpdatePasswordForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // ── Regex validators ──────────────────────────────────────────────────────
  // Min 12 chars, 1 uppercase, 1 lowercase, 1 digit, 1 special char (matches Supabase policy)
  const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{12,}$/;

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    // ── Client-side regex validation ──────────────────────────────────────
    if (!PASSWORD_REGEX.test(password)) {
      setError(
        "Password must be at least 12 characters and include an uppercase letter, a lowercase letter, a number, and a special character."
      );
      setIsLoading(false);
      return;
    }

    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      // Update this route to redirect to an authenticated route. The user already has an active session.
      router.push("/protected");
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <div className="bg-[#0D0D10]/95 backdrop-blur-md border border-[#1E293B] rounded-[2.5rem] p-8 md:p-10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] relative overflow-hidden">
        {/* --- Accenting Line --- */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#EDCBA8]/30 to-transparent"></div>

        <div className="flex flex-col items-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDCBA8]/5 border border-[#EDCBA8]/10 mb-6">
            <div className="w-1 h-1 rounded-full bg-[#EDCBA8] animate-pulse"></div>
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#EDCBA8]">Security</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight mb-3 text-center bg-gradient-to-b from-[#EDCBA8] to-[#cba37b] bg-clip-text text-transparent">
            Reset Password
          </h1>

          <p className="text-[#94A3B8] text-xs text-center max-w-xs leading-relaxed opacity-60 uppercase tracking-wider">
            Create a new secure password for your account
          </p>
        </div>

        <form onSubmit={handleForgotPassword} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]/40 ml-1">New Password</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#94A3B8]/20 group-focus-within:text-[#EDCBA8] transition-colors">
                <Lock size={16} />
              </div>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                className="w-full bg-[#000000]/50 border border-[#1E293B] rounded-2xl py-4 pl-11 pr-12 text-white text-sm placeholder-[#94A3B8]/10 focus:outline-none focus:border-[#EDCBA8]/30 focus:ring-4 focus:ring-[#EDCBA8]/5 transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="New password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#94A3B8]/40 hover:text-[#EDCBA8] transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] text-center font-medium animate-in fade-in slide-in-from-top-2">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full group relative overflow-hidden rounded-2xl transition-all duration-300 active:scale-[0.98] disabled:opacity-50"
          >
            <div className="absolute inset-0 bg-[#EDCBA8] group-hover:bg-[#f2dbbe] transition-colors duration-300"></div>
            <div className="relative py-4 px-6 flex items-center justify-center gap-2 text-black font-black text-sm uppercase tracking-widest">
              {isLoading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  <span>Save New Password</span>
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </div>
          </button>
        </form>
      </div>
    </div>
  );
}
