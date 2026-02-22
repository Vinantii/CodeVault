import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { AuthButton } from "@/components/auth-button"; // Reuse your existing button
import { Suspense } from "react";

export default async function NavActions() {
  // 1. Fetch User (This only delays THIS component, not the whole page)
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="flex items-center gap-4">
      {/* 2. Show Dashboard Link only if User exists */}
      {/* {user && (
        <Link 
          href="/dashboard" 
          className="text-sm font-medium hover:text-gray-600 transition-colors border border-gray-200 px-3 py-1.5 rounded-md bg-gray-50"
        >
          Dashboard
        </Link>
      )} */}

      {/* 3. Render Auth Button (Login/Logout) */}
      <Suspense fallback={<div className="h-8 w-20 bg-muted animate-pulse rounded" />}>
        <AuthButton />
      </Suspense>
    </div>
  );
}