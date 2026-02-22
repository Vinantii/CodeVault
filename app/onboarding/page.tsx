"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { User, Phone, School, BookOpen, GraduationCap, ChevronRight, Loader2, Sparkles } from "lucide-react";

export default function OnboardingPage() {
  const supabase = createClient();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [nameError, setNameError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);

  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    college_name: "",
    department: "",
    year_of_study: "",
  });

  // ── Regex validators ──────────────────────────────────────────────────────
  // Only letters and spaces (2–60 chars)
  const FULL_NAME_REGEX = /^[a-zA-Z\s]{2,60}$/;
  // Exactly 10 digits, starting with 6–9 (Indian mobile)
  const PHONE_REGEX = /^[6-9]\d{9}$/;
  // Letters, spaces, hyphens, dots, ampersands (institution/dept names)
  const TEXT_FIELD_REGEX = /^[a-zA-Z0-9\s\-&.,()]{2,100}$/;
  // Accepts: 1, 2, ... 6  OR  1st, 2nd, 3rd, 4th, 5th, 6th
  const YEAR_REGEX = /^([1-6]|[1-6](st|nd|rd|th))$/i;

  const submit = async () => {
    // Block if per-field errors exist
    if (nameError || phoneError) return;

    setLoading(true);
    setFormError(null);

    // 1. Get Current User
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      alert("User not logged in");
      setLoading(false);
      return;
    }

    // 2. Validate inputs with regex
    if (!form.full_name.trim() || !FULL_NAME_REGEX.test(form.full_name.trim())) {
      setFormError("Full name must be 2–60 characters and contain only letters and spaces.");
      setLoading(false);
      return;
    }

    if (form.phone && !PHONE_REGEX.test(form.phone.trim())) {
      setFormError("Enter a valid Indian phone number (e.g. 9876543210 or +919876543210).");
      setLoading(false);
      return;
    }

    if (form.college_name && !TEXT_FIELD_REGEX.test(form.college_name.trim())) {
      setFormError("College name contains invalid characters.");
      setLoading(false);
      return;
    }

    if (form.department && !TEXT_FIELD_REGEX.test(form.department.trim())) {
      setFormError("Department name contains invalid characters.");
      setLoading(false);
      return;
    }

    if (form.year_of_study && !YEAR_REGEX.test(form.year_of_study.trim())) {
      setFormError("Year of study must be a number (1–6) or ordinal (1st, 2nd, 3rd…).");
      setLoading(false);
      return;
    }

    // 3. CREATE OR UPDATE PROFILE
    const { error } = await supabase
      .from("profiles")
      .upsert({
        id: user.id,
        full_name: form.full_name,
        phone: form.phone,
        college_name: form.college_name,
        department: form.department,
        year_of_study: form.year_of_study,
        role: 'user',
      })
      .select();

    if (error) {
      console.error("Onboarding Error:", error);
      setFormError(error.message);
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
    <div className="min-h-screen w-full bg-[#000000] flex items-center justify-center p-6 relative overflow-hidden selection:bg-[#EDCBA8]/20 selection:text-[#EDCBA8]">
      {/* --- Ultra-subtle Atmospheric Depth --- */}
      <div
        className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full opacity-[0.06] blur-[120px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #6D28D9 0%, transparent 70%)' }}
      ></div>
      <div
        className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full opacity-[0.04] blur-[100px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #F39C12 0%, transparent 70%)' }}
      ></div>

      <div className="w-full max-w-xl z-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="bg-[#0D0D10]/95 backdrop-blur-md border border-[#1E293B] rounded-[2.5rem] p-8 md:p-12 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] relative overflow-hidden">

          {/* --- Accenting Line --- */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#EDCBA8]/30 to-transparent"></div>

          <div className="flex flex-col items-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDCBA8]/5 border border-[#EDCBA8]/10 mb-6">
              <div className="w-1 h-1 rounded-full bg-[#EDCBA8] animate-pulse"></div>
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#EDCBA8]">Identity Initialization</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-center bg-gradient-to-b from-[#EDCBA8] to-[#cba37b] bg-clip-text text-transparent">
              Create Profile
            </h1>

            <p className="text-[#94A3B8] text-sm text-center max-w-xs leading-relaxed opacity-60">
              Provide your academic details to unlock personalized insights and tools.
            </p>
          </div>

          <div className="space-y-6">
            {/* --- Full Name --- */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]/40 ml-1">Legal Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#94A3B8]/20 group-focus-within:text-[#EDCBA8] transition-colors">
                  <User size={16} />
                </div>
                <input
                  type="text"
                  placeholder="John Doe"
                  className={`w-full bg-[#000000]/50 border rounded-2xl py-4 pl-11 pr-4 text-white text-sm placeholder-[#94A3B8]/10 focus:outline-none focus:ring-4 focus:ring-[#EDCBA8]/5 transition-all ${nameError
                      ? "border-red-500/50 focus:border-red-500/50"
                      : "border-[#1E293B] focus:border-[#EDCBA8]/30"
                    }`}
                  value={form.full_name}
                  onChange={(e) => {
                    const val = e.target.value;
                    setForm({ ...form, full_name: val });
                    // Validate: letters and spaces only
                    if (val && /[^a-zA-Z\s]/.test(val)) {
                      setNameError("Name can only contain letters and spaces.");
                    } else {
                      setNameError(null);
                    }
                  }}
                />
              </div>
              {nameError && (
                <p className="text-red-400 text-[10px] ml-1 mt-1 font-medium">{nameError}</p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* --- Phone --- */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]/40 ml-1">Contact</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#94A3B8]/20 group-focus-within:text-[#EDCBA8] transition-colors">
                    <Phone size={16} />
                  </div>
                  <input
                    type="tel"
                    placeholder="9876543210"
                    maxLength={10}
                    inputMode="numeric"
                    className={`w-full bg-[#000000]/50 border rounded-2xl py-4 pl-11 pr-4 text-white text-sm placeholder-[#94A3B8]/10 focus:outline-none focus:ring-4 focus:ring-[#EDCBA8]/5 transition-all ${phoneError
                        ? "border-red-500/50 focus:border-red-500/50"
                        : "border-[#1E293B] focus:border-[#EDCBA8]/30"
                      }`}
                    value={form.phone}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm({ ...form, phone: val });
                      // Validate: digits only
                      if (val && /\D/.test(val)) {
                        setPhoneError("Phone number can only contain digits (0–9).");
                      } else {
                        setPhoneError(null);
                      }
                    }}
                  />
                </div>
                {phoneError && (
                  <p className="text-red-400 text-[10px] ml-1 mt-1 font-medium">{phoneError}</p>
                )}
              </div>

              {/* --- College --- */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]/40 ml-1">Institution</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#94A3B8]/20 group-focus-within:text-[#EDCBA8] transition-colors">
                    <School size={16} />
                  </div>
                  <input
                    type="text"
                    placeholder="University"
                    className="w-full bg-[#000000]/50 border border-[#1E293B] rounded-2xl py-4 pl-11 pr-4 text-white text-sm placeholder-[#94A3B8]/10 focus:outline-none focus:border-[#EDCBA8]/30 focus:ring-4 focus:ring-[#EDCBA8]/5 transition-all"
                    value={form.college_name}
                    onChange={(e) => setForm({ ...form, college_name: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* --- Department --- */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]/40 ml-1">Major/Dept</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#94A3B8]/20 group-focus-within:text-[#EDCBA8] transition-colors">
                    <BookOpen size={16} />
                  </div>
                  <input
                    type="text"
                    placeholder="Engineering"
                    className="w-full bg-[#000000]/50 border border-[#1E293B] rounded-2xl py-4 pl-11 pr-4 text-white text-sm placeholder-[#94A3B8]/10 focus:outline-none focus:border-[#EDCBA8]/30 focus:ring-4 focus:ring-[#EDCBA8]/5 transition-all"
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                  />
                </div>
              </div>

              {/* --- Year --- */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]/40 ml-1">Current Year</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#94A3B8]/20 group-focus-within:text-[#EDCBA8] transition-colors">
                    <GraduationCap size={16} />
                  </div>
                  <input
                    type="text"
                    placeholder="e.g. 3rd"
                    className="w-full bg-[#000000]/50 border border-[#1E293B] rounded-2xl py-4 pl-11 pr-4 text-white text-sm placeholder-[#94A3B8]/10 focus:outline-none focus:border-[#EDCBA8]/30 focus:ring-4 focus:ring-[#EDCBA8]/5 transition-all"
                    value={form.year_of_study}
                    onChange={(e) => setForm({ ...form, year_of_study: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* --- Error Message --- */}
            {formError && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] text-center font-medium animate-in fade-in slide-in-from-top-2">
                {formError}
              </div>
            )}

            {/* --- Action Button --- */}
            <button
              onClick={submit}
              disabled={loading}
              className="w-full mt-6 group relative overflow-hidden rounded-2xl transition-all duration-300 active:scale-[0.98] disabled:opacity-50"
            >
              <div className="absolute inset-0 bg-[#EDCBA8] group-hover:bg-[#f2dbbe] transition-colors duration-300"></div>
              <div className="relative py-4 px-6 flex items-center justify-center gap-2 text-black font-black text-sm uppercase tracking-widest">
                {loading ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <>
                    <span>Initialize Profile</span>
                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </div>
            </button>


          </div>
        </div>

        <p className="text-center text-[#1E293B] mt-10 text-[9px] font-bold tracking-[0.6em] uppercase opacity-40">
          Neural Core Authorization • v1.0.9
        </p>
      </div>
    </div>
  );
}
