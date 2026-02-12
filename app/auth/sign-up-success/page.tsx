import Link from "next/link";
import { Mail, CheckCircle2, ChevronRight } from "lucide-react";

export default function Page() {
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
        <div className="bg-[#0D0D10]/95 backdrop-blur-md border border-[#1E293B] rounded-[2.5rem] p-8 md:p-12 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] relative overflow-hidden text-center">

          {/* --- Accenting Line --- */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#EDCBA8]/30 to-transparent"></div>

          <div className="flex flex-col items-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDCBA8]/5 border border-[#EDCBA8]/10 mb-8">
              <div className="w-1 h-1 rounded-full bg-[#EDCBA8] animate-pulse"></div>
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#EDCBA8]">Registration Complete</span>
            </div>

            <div className="relative mb-8 group">
              <div className="absolute inset-0 bg-[#EDCBA8]/20 blur-xl rounded-full scale-0 group-hover:scale-110 transition-transform duration-700"></div>
              <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#1E293B] to-[#0D0D10] border border-[#EDCBA8]/20 flex items-center justify-center shadow-2xl">
                <Mail className="text-[#EDCBA8] w-8 h-8" strokeWidth={1.5} />
                <div className="absolute -bottom-2 -right-2 bg-[#EDCBA8] rounded-full p-1.5 border-[4px] border-[#0D0D10]">
                  <CheckCircle2 size={12} className="text-[#0D0D10] fill-current" />
                </div>
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 bg-gradient-to-b from-[#EDCBA8] to-[#cba37b] bg-clip-text text-transparent">
              Welcome Aboard
            </h1>

            <p className="text-[#94A3B8] text-sm max-w-sm leading-relaxed opacity-80 mx-auto">
              You&apos;ve successfully initiated your account. Please check your email inbox to verify your identity and unlock full access.
            </p>
          </div>

          <div className="flex flex-col gap-4 max-w-xs mx-auto">
            <Link
              href="/auth/login"
              className="w-full group relative overflow-hidden rounded-2xl transition-all duration-300 active:scale-[0.98]"
            >
              <div className="absolute inset-0 bg-[#EDCBA8] group-hover:bg-[#f2dbbe] transition-colors duration-300"></div>
              <div className="relative py-4 px-6 flex items-center justify-center gap-2 text-black font-black text-sm uppercase tracking-widest">
                <span>Proceed to Login</span>
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <p className="text-[10px] text-[#94A3B8]/40 font-medium uppercase tracking-wider mt-4">
              Step 1 of 2: Email Verification
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
