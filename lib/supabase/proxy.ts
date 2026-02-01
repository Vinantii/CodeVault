import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { hasEnvVars } from "../utils";

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  // Skip auth logic if env vars missing (starter behavior)
  if (!hasEnvVars) {
    return response;
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );

          response = NextResponse.next({ request });

          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // DO NOT move code between client creation and getClaims
  const { data } = await supabase.auth.getClaims();
  const user = data?.claims;

  const pathname = request.nextUrl.pathname;

  /* ---------------------------------------------------
     Allow public + auth-related routes unconditionally
  ---------------------------------------------------- */
  if (
    pathname === "/" ||
    pathname.startsWith("/auth") ||
    pathname.startsWith("/login") ||
    pathname === "/onboarding" || // ✅ Explicitly allowed
    pathname === "/post-auth"
  ) {
    return response;
  }

  /* ---------------------------------------------------
     Block unauthenticated users from protected routes
  ---------------------------------------------------- */
  if (!user) {
    const url = request.nextUrl.clone();
    url.pathname = "/auth/login";
    return NextResponse.redirect(url);
  }

  /* ---------------------------------------------------
     ✅ FIXED: Removed the block that redirected 
     /protected -> /post-auth. 
     This prevents the infinite loop.
  ---------------------------------------------------- */

  return response;
}