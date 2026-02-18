import React, { Suspense } from 'react';

// Client Components
import IntroWrapper from '@/components/intro-wrapper';
import HandshakeIntro from '@/components/HandshakeIntro';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PastEvents from '@/components/Pastevents';
import TeamSection from '@/components/TeamSection';
import GlobeWrapper from '@/components/GlobeWrapper';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

// Server Components
import UpcomingEvents from '@/components/UpcomingEvents';
import OnboardingAlert from '@/components/onboarding-alert';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#000000] text-foreground relative overflow-hidden selection:bg-[#EDCBA8]/20 selection:text-[#EDCBA8]">
      <IntroWrapper intro={<HandshakeIntro />}>
        {/* --- Premium Background Architecture --- */}
        <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#1E293B,transparent_1px),linear-gradient(to_bottom,#1E293B,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.15]"></div>

        {/* --- Atmospheric Depth --- */}
        <div className="absolute top-[-10%] right-[-5%] w-[1000px] h-[1000px] rounded-full opacity-[0.08] blur-[140px] pointer-events-none z-0" style={{ background: 'radial-gradient(circle, #6D28D9 0%, transparent 70%)' }}></div>
        <div className="absolute top-[70%] left-[-5%] w-[800px] h-[800px] rounded-full opacity-[0.06] blur-[120px] pointer-events-none z-0" style={{ background: 'radial-gradient(circle, #F39C12 0%, transparent 70%)' }}></div>

        <div className="relative z-10 flex flex-col items-center w-full">
          <Navbar />

          <div className="w-full flex flex-col items-center">
            {/* LAZY CHECK: Runs in parallel without blocking the page */}
            <Suspense fallback={null}>
              <OnboardingAlert />
            </Suspense>

            {/* FRONTEND HERO */}
            <section id="home" data-nav="Home" className="w-full scroll-mt-24 z-10">
              <Hero />
            </section>

            {/* ABOUT US */}
            <section
              id="about"
              data-nav="About Us"
              className="w-full scroll-mt-24 pt-10 pb-6 sm:py-16 px-6 sm:px-10 text-white z-10"
            >
              <GlobeWrapper />
            </section>

            {/* EVENTS SECTION */}
            <Suspense fallback={<div className="h-32 w-full max-w-6xl mx-auto bg-[#1E293B]/20 animate-pulse rounded-2xl" />}>
              <UpcomingEvents />
            </Suspense>

            {/* PAST EVENTS, TEAM & CONTACT */}
            <div className="w-full z-10">
              {/* <PastEvents /> */}
              <TeamSection />
              <ContactSection />
            </div>

            {/* MERGED FOOTER */}
            <div className="w-full z-10">
              <Footer />
            </div>

          </div>
        </div>
      </IntroWrapper>
    </main>
  );
}