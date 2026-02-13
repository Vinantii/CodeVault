import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import { ThemeSwitcher } from "@/components/theme-switcher";
import UpcomingEvents from "@/components/UpcomingEvents";
import OnboardingAlert from "@/components/onboarding-alert";
import { Sparkles, Trophy, ShieldCheck, Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#000000] text-foreground relative overflow-hidden selection:bg-[#EDCBA8]/20 selection:text-[#EDCBA8]">

      {/* --- Premium Background Architecture --- */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#1E293B,transparent_1px),linear-gradient(to_bottom,#1E293B,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.15]"></div>

      {/* --- Atmospheric Depth --- */}
      <div className="absolute top-[-10%] right-[-5%] w-[1000px] h-[1000px] rounded-full opacity-[0.08] blur-[140px] pointer-events-none z-0" style={{ background: 'radial-gradient(circle, #6D28D9 0%, transparent 70%)' }}></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[800px] h-[800px] rounded-full opacity-[0.06] blur-[120px] pointer-events-none z-0" style={{ background: 'radial-gradient(circle, #F39C12 0%, transparent 70%)' }}></div>

      <div className="relative z-10 flex flex-col items-center">
        <Navbar />

        <div className="w-full flex flex-col items-center">
          {/* LAZY CHECK: Runs in parallel without blocking the page */}
          <Suspense fallback={null}>
            <OnboardingAlert />
          </Suspense>

          {/* HERO SECTION */}
          <section className="w-full max-w-6xl px-6 pt-24 pb-20 flex flex-col items-center text-center relative">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EDCBA8]/5 border border-[#EDCBA8]/10 mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
              <Sparkles size={14} className="text-[#EDCBA8] animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#EDCBA8]">Elite Event Platform</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white leading-tight mb-8 max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
              Where Visionaries <span className="bg-gradient-to-r from-[#EDCBA8] via-[#f2dbbe] to-[#EDCBA8] bg-clip-text text-transparent">Compete</span> & Create.
            </h1>

            <p className="text-[#94A3B8] text-lg md:text-xl leading-relaxed opacity-60 max-w-2xl mb-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
              Join the elite league of innovators. Access high-stakes hackathons, strategic workshops, and premier consultancy events all in one ecosystem.
            </p>

            <div className="flex flex-wrap justify-center gap-8 mb-20 animate-in fade-in zoom-in duration-1000 delay-300">
              <HeroMetric icon={<Trophy size={18} />} label="Events Completed" value="45+" />
              <HeroMetric icon={<ShieldCheck size={18} />} label="Secure Portal" value="Verified" />
              <HeroMetric icon={<Zap size={18} />} label="Live Updates" value="99.9%" />
            </div>
          </section>

          {/* EVENTS SECTION */}
          <section className="w-full max-w-6xl px-6 py-10 flex flex-col gap-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#1E293B] pb-10">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDCBA8]/5 border border-[#EDCBA8]/10 mb-2">
                  <div className="w-1 h-1 rounded-full bg-[#EDCBA8] animate-pulse"></div>
                  <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#EDCBA8]">Live Catalog</span>
                </div>
                <h2 className="text-3xl font-bold text-white tracking-tight">
                  Available Opportunities
                </h2>
              </div>
              <p className="text-[#94A3B8] text-sm max-w-md opacity-60">
                Explore our curated list of upcoming challenges and learning tracks designed for the next generation of leaders.
              </p>
            </div>

            <div className="grid gap-6">
              <Suspense fallback={
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-32 w-full bg-[#1E293B]/20 animate-pulse rounded-2xl border border-[#1E293B]/50" />
                  ))}
                </div>
              }>
                <UpcomingEvents />
              </Suspense>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="w-full max-w-6xl mx-auto px-6 pt-24 pb-12 mt-20 border-t border-[#1E293B]/50 relative overflow-hidden group">
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#EDCBA8]/20 to-transparent"></div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#EDCBA8]/10 border border-[#EDCBA8]/20 flex items-center justify-center">
                    <Trophy size={14} className="text-[#EDCBA8]" />
                  </div>
                  <div className="text-sm font-black tracking-[0.2em] text-white uppercase opacity-80">DCG Core</div>
                </div>
                <p className="text-[10px] text-[#94A3B8]/40 uppercase tracking-[0.2em] font-medium ml-1">Architected for Professional Excellence • © 2026</p>
              </div>

              <div className="flex items-center gap-12">
                <div className="hidden md:flex flex-col items-end gap-1">
                  <p className="text-[9px] text-[#94A3B8]/30 uppercase tracking-[0.3em] font-bold">System Integrity</p>
                  <p className="text-[11px] text-[#EDCBA8]/60 font-mono font-medium tracking-tight">Authenticated Node: Alpha-7</p>
                </div>
                <ThemeSwitcher />
              </div>
            </div>
          </footer>
        </div>
      </div>
    </main>
  );
}

function HeroMetric({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="text-[#EDCBA8]/40 mb-1">{icon}</div>
      <span className="text-2xl font-black text-white tracking-tight">{value}</span>
      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]/40">{label}</span>
    </div>
  );
}
