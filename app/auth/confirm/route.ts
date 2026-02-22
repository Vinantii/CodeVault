import { createClient } from "@/lib/supabase/server";
import { type EmailOtpType } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { type NextRequest } from "next/server";

// keep this list here OR later move to DB / env
const ALLOWED_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "outlook.com",
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const token_hash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const next = searchParams.get("next") ?? "/";

  if (!token_hash || !type) {
    redirect(`/auth/error?error=Invalid authentication request`);
  }

  const supabase = await createClient();

  // 1️⃣ Verify OTP
  const { error: otpError } = await supabase.auth.verifyOtp({
    type,
    token_hash,
  });

  if (otpError) {
    redirect(`/auth/error?error=${otpError.message}`);
  }

  // 2️⃣ Fetch signed-in user
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user?.email) {
    redirect(`/auth/error?error=Unable to verify user email`);
  }

  // 3️⃣ Email domain validation
  const emailDomain = user.email.split("@")[1]?.toLowerCase();

  const isAllowed =
    ALLOWED_DOMAINS.includes(emailDomain) ||
    emailDomain.endsWith(".onmicrosoft.com");

  if (!isAllowed) {
    redirect(
      `/auth/error?error=Sign up with this email domain is not allowed. Please use an approved email address.`
    );
  }

  // 4️⃣ All good → continue
  redirect(next);
}
