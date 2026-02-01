"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function OnboardingPage() {
  const supabase = createClient();
  const router = useRouter();

  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    college_name: "",
    department: "",
    year_of_study: "",
  });

  const submit = async () => {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    console.log("USER:", user);
    console.log("USER ERROR:", userError);

    if (!user) {
      alert("User not logged in");
      return;
    }

    const { data, error } = await supabase
      .from("profiles")
      .update({
        full_name: form.full_name,
        phone: form.phone,
        college_name: form.college_name,
        department: form.department,
        year_of_study: form.year_of_study,
      })
      .eq("id", user.id)
      .select(); // 👈 IMPORTANT

    console.log("UPDATE RESULT:", data);
    console.log("UPDATE ERROR:", error);

    if (error) {
      alert(error.message);
      return;
    }

    if (!data || data.length === 0) {
      alert("No rows updated — check RLS");
      return;
    }

    router.push("/post-auth");
  };

  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">Complete your profile</h1>

      {Object.keys(form).map((key) => (
        <input
          key={key}
          placeholder={key.replace("_", " ")}
          className="border p-2 w-full"
          value={(form as any)[key]}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        />
      ))}

      <button
        onClick={submit}
        className="bg-black text-white px-4 py-2 rounded"
      >
        Save & Continue
      </button>
    </div>
  );
}
