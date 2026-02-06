"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function OnboardingPage() {
  const supabase = createClient();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    college_name: "",
    department: "",
    year_of_study: "",
  });

  const submit = async () => {
    setLoading(true);

    // 1. Get Current User
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      alert("User not logged in");
      setLoading(false);
      return;
    }

    // 2. Validate inputs (Database requires full_name)
    if (!form.full_name.trim()) {
      alert("Full Name is required");
      setLoading(false);
      return;
    }

    // 3. CREATE OR UPDATE PROFILE
    // We use .upsert() because the row likely doesn't exist yet.
    const { data, error } = await supabase
      .from("profiles")
      .upsert({
        id: user.id, // ⚠️ CRITICAL: Must match the Auth User ID
        full_name: form.full_name,
        phone: form.phone,
        college_name: form.college_name,
        department: form.department,
        year_of_study: form.year_of_study,
        role: 'user', // Default role
        // updated_at: new Date().toISOString(), // Uncomment if you have this column
      })
      .select();

    if (error) {
      console.error("Onboarding Error:", error);
      alert(error.message);
      setLoading(false);
      return;
    }

    // 4. Success Redirect
    // 4. Success Redirect
    const redirectUrl = localStorage.getItem("postLoginRedirect") || "/";
    localStorage.removeItem("postLoginRedirect");
    router.push(redirectUrl);
    router.refresh();
  };

  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">Complete your profile</h1>

      {Object.keys(form).map((key) => (
        <div key={key}>
          <input
            placeholder={key.replace("_", " ")}
            className="border p-2 w-full capitalize rounded"
            value={(form as any)[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          />
        </div>
      ))}

      <button
        onClick={submit}
        disabled={loading}
        className="bg-black text-white px-4 py-2 rounded w-full hover:bg-gray-800 disabled:opacity-50"
      >
        {loading ? "Creating Profile..." : "Save & Continue"}
      </button>
    </div>
  );
}