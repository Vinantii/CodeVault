import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default async function OnboardingAlert() {
  const supabase = await createClient();

  // 1. Get User
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  // 2. Check Profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, phone, college_name")
    .eq("id", user.id)
    .single();

  // Check if profile is complete (add any other required fields here)
  const isComplete =
    profile && profile.full_name && profile.phone && profile.college_name;

  // 3. If complete, render nothing
  if (isComplete) return null;

  // 4. Render the Alert (Styled like EnvVarWarning)
  return (
    <div className="w-full flex justify-center py-2 bg-yellow-50 dark:bg-yellow-900/10 border-b border-yellow-200 dark:border-yellow-800">
      <div className="flex gap-4 items-center">
        <Badge variant={"outline"} className="font-normal border-yellow-500 text-yellow-700 dark:text-yellow-400">
          ⚠️ Profile Incomplete: Event registration is locked
        </Badge>
        <div className="flex gap-2">
          <Button asChild size="sm" variant={"default"} className="bg-yellow-600 hover:bg-yellow-700 text-white border-none">
            <Link href="/onboarding">
              Complete Setup
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}