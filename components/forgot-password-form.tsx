'use client'

import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useState } from "react";
import { Turnstile } from "@marsidev/react-turnstile";
import { Mail, Loader2, ChevronRight } from "lucide-react";

export function ForgotPasswordForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  // ── Regex validators ──────────────────────────────────────────────────────
  const EMAIL_REGEX = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    // ── Client-side regex validation ──────────────────────────────────────
    if (!EMAIL_REGEX.test(email)) {
      setError("Please enter a valid email address.");
      setIsLoading(false);
      return;
    }

    if (!captchaToken) {
      setError("Please complete the CAPTCHA challenge.");
      setIsLoading(false);
      return;
    }

    try {
      // The url which will be included in the email. This URL needs to be configured in your redirect URLs in the Supabase dashboard at https://supabase.com/dashboard/project/_/auth/url-configuration
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/update-password`,
        captchaToken: captchaToken,
      });
      if (error) throw error;
      setSuccess(true);
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred");
      setCaptchaToken(null);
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
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#EDCBA8]">Recovery</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight mb-3 text-center bg-gradient-to-b from-[#EDCBA8] to-[#cba37b] bg-clip-text text-transparent">
            {success ? "Check Your Email" : "Reset Password"}
          </h1>

          <p className="text-[#94A3B8] text-xs text-center max-w-xs leading-relaxed opacity-60 uppercase tracking-wider">
            {success
              ? "Password reset instructions have been sent to your email."
              : "Enter your email to receive reset instructions"}
          </p>
        </div>

        {success ? (
          <div className="pt-4 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]/40 mb-6">
              Didn't receive it? Check your spam folder or
            </p>
            <button
              onClick={() => setSuccess(false)}
              className="text-[#EDCBA8] hover:underline underline-offset-4 decoration-[#EDCBA8]/30 text-xs uppercase tracking-widest font-bold"
            >
              Try Again
            </button>
          </div>
        ) : (
          <form onSubmit={handleForgotPassword} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]/40 ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#94A3B8]/20 group-focus-within:text-[#EDCBA8] transition-colors">
                  <Mail size={16} />
                </div>
                <input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  className="w-full bg-[#000000]/50 border border-[#1E293B] rounded-2xl py-4 pl-11 pr-4 text-white text-sm placeholder-[#94A3B8]/10 focus:outline-none focus:border-[#EDCBA8]/30 focus:ring-4 focus:ring-[#EDCBA8]/5 transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-3 pb-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]/40 ml-1">Identity Verification</label>
              <div className="w-full bg-[#000000]/30 border border-[#1E293B] rounded-2xl overflow-hidden transition-all hover:border-[#EDCBA8]/20 flex justify-center py-2">
                <div className="scale-[0.85] origin-center">
                  <Turnstile
                    siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                    onSuccess={(token) => setCaptchaToken(token)}
                    onError={() => setError("CAPTCHA validation failed")}
                    onExpire={() => setCaptchaToken(null)}
                    options={{
                      theme: 'dark',
                      size: 'normal',
                      appearance: 'always'
                    }}
                    className="!max-w-full"
                  />
                </div>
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
                    <span>Send Reset Email</span>
                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </div>
            </button>

            <div className="pt-4 text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]/40">
                Remember your password?{" "}
                <Link
                  href="/auth/login"
                  className="text-[#EDCBA8] hover:underline underline-offset-4 decoration-[#EDCBA8]/30"
                >
                  Login
                </Link>
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
