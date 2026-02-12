"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { User, Phone, School, BookOpen, GraduationCap, ChevronRight, Loader2, Sparkles } from "lucide-react";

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

    // 2. Validate inputs
    if (!form.full_name.trim()) {
      alert("Full Name is required");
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
                  className="w-full bg-[#000000]/50 border border-[#1E293B] rounded-2xl py-4 pl-11 pr-4 text-white text-sm placeholder-[#94A3B8]/10 focus:outline-none focus:border-[#EDCBA8]/30 focus:ring-4 focus:ring-[#EDCBA8]/5 transition-all"
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                />
              </div>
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
                    placeholder="+91..."
                    className="w-full bg-[#000000]/50 border border-[#1E293B] rounded-2xl py-4 pl-11 pr-4 text-white text-sm placeholder-[#94A3B8]/10 focus:outline-none focus:border-[#EDCBA8]/30 focus:ring-4 focus:ring-[#EDCBA8]/5 transition-all"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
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
