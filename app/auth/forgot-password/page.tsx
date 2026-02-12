import { ForgotPasswordForm } from "@/components/forgot-password-form";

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
        <ForgotPasswordForm />
      </div>
    </div>
  );
}
