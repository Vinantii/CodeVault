"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  Share2,
  Trophy,
  CheckCircle2,
  Mail,
  Phone,
  ArrowRight,
  ArrowLeft
} from "lucide-react";

type Props = {
  event: any;
  user: any;
  profile: any;
  isRegistered: boolean;
  teamCode?: string;
};

export default function EventDetails({ event, user, profile, isRegistered, teamCode }: Props) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("about");

  const handleRegister = () => {
    // 1. Not Logged In
    if (!user) {
      localStorage.setItem("postLoginRedirect", `/events/${event.id}/register`);
      router.push("/login");
      return;
    }

    // 2. Profile Incomplete
    const isProfileComplete =
      profile &&
      profile.full_name &&
      profile.phone &&
      profile.college_name;

    if (!isProfileComplete) {
      localStorage.setItem("postLoginRedirect", `/events/${event.id}/register`);
      router.push("/onboarding");
      return;
    }

    // 3. Register
    router.push(`/events/${event.id}/register`);
  };

  const isRegistrationOpen =
    new Date(event.registration_start) <= new Date() &&
    new Date(event.registration_end) >= new Date();

  return (
    <div className="min-h-screen bg-black text-gray-200 font-sans selection:bg-white/20">

      {/* 0. NAVIGATION */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-md border-b border-white/10 h-16 flex items-center justify-center">
        <div className="w-full max-w-6xl px-4 md:px-8 flex justify-between items-center">
          <Link href="/" className="font-bold text-lg tracking-tight hover:opacity-80 transition-opacity text-white">
            DJS CONSULTING GROUP
          </Link>

          <Link href="/" className="text-sm font-medium text-gray-400 hover:text-white transition-colors flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Events
          </Link>
        </div>
      </nav>

      {/* 1. HERO SECTION */}
      <div className="relative w-full border-b border-white/10 pt-16">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 via-black to-black opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-800/40 via-transparent to-transparent" />

        <div className="relative max-w-6xl mx-auto px-4 md:px-8 pt-24 pb-12">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Event Logo / Placeholder */}
            <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-zinc-800 to-zinc-950 rounded-2xl flex items-center justify-center border border-white/10 shadow-2xl shrink-0">
              <Trophy className="w-10 h-10 md:w-12 md:h-12 text-white/80" />
            </div>

            <div className="flex-1 space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge>{event.mode}</Badge>
                <Badge variant="outline">{event.participation_type} Participation</Badge>
                {event.registration_fee === 0 ? (
                  <Badge variant="success">Free</Badge>
                ) : (
                  <Badge variant="outline">₹{event.registration_fee}</Badge>
                )}
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                {event.name}
              </h1>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-zinc-900 rounded-full border border-white/5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span>{event.college_name}</span>
                </div>
                <div className="hidden sm:block h-1 w-1 rounded-full bg-zinc-700" />
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-zinc-900 rounded-full border border-white/5">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <span>Updated {new Date(event.updated_at || event.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex flex-col gap-3 min-w-[200px] items-end">
              {isRegistered ? (
                <div className="w-full flex flex-col gap-2">
                  <button disabled className="w-full px-6 py-3 bg-zinc-800 text-green-400 border border-green-900/30 rounded-lg font-medium cursor-not-allowed flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Registered
                  </button>
                  {teamCode && (
                    <div className="text-center p-2 bg-zinc-900/50 border border-white/10 rounded-lg">
                      <p className="text-[10px] uppercase text-zinc-500 font-bold mb-1">Your Team Code</p>
                      <p className="text-lg font-mono font-bold text-white tracking-widest select-all">{teamCode}</p>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={handleRegister}
                  disabled={!isRegistrationOpen}
                  className="w-full px-6 py-3 bg-white text-black hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-bold transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)]"
                >
                  {!isRegistrationOpen ? "Registration Closed" : "Register Now"}
                </button>
              )}
              {new Date(event.registration_end).getFullYear() !== 2099 && (
                <p className="text-xs text-zinc-500">
                  Ends by {new Date(event.registration_end).toLocaleDateString()}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN CONTENT GRID */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* LEFT COLUMN */}
        <div className="lg:col-span-2 space-y-8">

          {/* Custom Tabs */}
          <div className="border-b border-white/10 flex gap-6">
            {["about", "schedule", "contact"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-medium transition-all relative ${activeTab === tab ? "text-white" : "text-gray-500 hover:text-gray-300"
                  }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white shadow-[0_0_10px_white]" />
                )}
              </button>
            ))}
          </div>

          <div className="min-h-[300px] animate-in fade-in slide-in-from-bottom-4 duration-500">
            {activeTab === "about" && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  About the Event
                </h3>
                <div className="prose prose-invert prose-p:text-gray-400 prose-headings:text-white max-w-none whitespace-pre-line leading-relaxed">
                  {event.description || "No description provided for this event."}
                </div>
              </div>
            )}

            {activeTab === "schedule" && (
              <div className="space-y-8">
                <h3 className="text-xl font-bold text-white">Event Timeline</h3>
                <div className="relative border-l border-zinc-800 ml-3 space-y-8">
                  <TimelineItem
                    date={event.registration_start}
                    title="Registration Opens"
                    description="Applications begin"
                  />
                  <TimelineItem
                    date={event.registration_end}
                    title="Registration Closes"
                    description="Last chance to apply"
                  />
                  <TimelineItem
                    date={event.start_datetime}
                    title="Event Starts"
                    description="The main event begins"
                    isHighlight
                  />
                  <TimelineItem
                    date={event.end_datetime}
                    title="Event Ends"
                    description="Conclusion and wrapping up"
                  />
                </div>
              </div>
            )}

            {activeTab === "contact" && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-white">Get in Touch</h3>
                <div className="grid gap-4">
                  {event.contact_phones?.map((phone: string, i: number) => (
                    <ContactCard key={i} icon={<Phone className="w-4 h-4" />} label="Phone" value={phone} />
                  ))}
                  {event.contact_emails?.map((email: string, i: number) => (
                    <ContactCard key={i} icon={<Mail className="w-4 h-4" />} label="Email" value={email} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN (SIDEBAR) */}
        <div className="space-y-6">
          <div className="p-6 rounded-xl border border-white/10 bg-zinc-900/30 backdrop-blur-sm space-y-6">
            <h4 className="text-white font-semibold flex items-center gap-2">
              <div className="w-1 h-4 bg-white rounded-full"></div>
              Event Details
            </h4>

            <div className="space-y-4">
              <SidebarRow
                label="Team Size"
                value={
                  event.participation_type === 'individual'
                    ? 'Individual'
                    : (event.min_team_size || event.max_team_size)
                      ? `${event.min_team_size || 1} - ${event.max_team_size} Members`
                      : capitalize(event.participation_type)
                }
                icon={<Users className="w-4 h-4" />}
              />
              <SidebarRow
                label="Venue"
                value={event.mode === 'online' ? 'Online' : event.venue_address}
                icon={<MapPin className="w-4 h-4" />}
              />
              <SidebarRow
                label="Max Participants"
                value={event.max_participants ? event.max_participants.toString() : "Unlimited"}
                icon={<div className="w-4 h-4 rounded-full border border-gray-600 flex items-center justify-center text-[10px]">#</div>}
              />
              <SidebarRow
                label="Registration Fee"
                value={event.registration_fee === 0 ? "Free" : `₹${event.registration_fee}`}
                icon={<div className="w-4 h-4 rounded-full border border-gray-600 flex items-center justify-center text-[10px]">₹</div>}
              />
            </div>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-b from-zinc-900 to-black border border-white/5 text-center space-y-4">
            <h4 className="text-white font-semibold">Share this Event</h4>
            <p className="text-xs text-gray-500">Invite friends to participate</p>
            <button className="w-full py-2.5 rounded-lg border border-white/10 hover:bg-white/5 transition-colors text-sm text-gray-300 flex items-center justify-center gap-2">
              <Share2 className="w-4 h-4" />
              Copy Link
            </button>
          </div>
        </div>

      </div>

      {/* MOBILE FIXED CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-black/80 backdrop-blur-xl border-t border-white/10 md:hidden z-50">
        {isRegistered ? (
          <button disabled className="w-full py-3 bg-zinc-800 text-green-400 border border-green-900/30 rounded-lg font-medium cursor-not-allowed">
            Registered
          </button>
        ) : (
          <button
            onClick={handleRegister}
            disabled={!isRegistrationOpen}
            className="w-full py-3 bg-white text-black font-bold rounded-lg shadow-lg disabled:opacity-50"
          >
            {!isRegistrationOpen ? "Closed" : "Register Now"}
          </button>
        )}
      </div>

    </div>
  );
}


/* --- COMPONENTS --- */

function Badge({ children, variant = "default" }: { children: React.ReactNode, variant?: "default" | "outline" | "success" }) {
  const styles = {
    default: "bg-white/10 text-white border-transparent",
    outline: "bg-transparent text-gray-400 border-zinc-700",
    success: "bg-green-500/10 text-green-400 border-green-900/30"
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize ${styles[variant]}`}>
      {children}
    </span>
  );
}

function TimelineItem({ date, title, description, isHighlight }: { date: string, title: string, description: string, isHighlight?: boolean }) {
  if (!date) return null;
  const d = new Date(date);

  return (
    <div className="relative pl-8 group">
      <div className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full border-2 ${isHighlight ? "bg-white border-white shadow-[0_0_10px_white]" : "bg-black border-zinc-600 group-hover:border-zinc-400"}`} />
      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
        <span className="text-xs text-zinc-500 font-mono min-w-[120px]">
          {d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
        </span>
        <div>
          <p className={`font-semibold ${isHighlight ? "text-white" : "text-gray-300"}`}>{title}</p>
          <p className="text-sm text-gray-500">{description}</p>
        </div>
      </div>
    </div>
  );
}

function ContactCard({ icon, label, value }: { icon: any, label: string, value: string }) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-lg bg-zinc-900/50 border border-white/5">
      <div className="p-2 bg-black rounded-lg border border-white/10 text-gray-400">
        {icon}
      </div>
      <div>
        <p className="text-xs text-zinc-500 uppercase tracking-wider font-bold">{label}</p>
        <p className="text-gray-300 font-medium">{value}</p>
      </div>
    </div>
  );
}

function SidebarRow({ label, value, icon }: { label: string, value: string, icon: any }) {
  return (
    <div className="flex items-start gap-3">
      <div className="text-gray-500 mt-1">
        {icon}
      </div>
      <div className="flex-1 flex justify-between items-start border-b border-white/5 pb-2">
        <span className="text-sm text-gray-500 shrink-0 mr-4">{label}</span>
        <span className="text-sm text-gray-300 font-medium text-right break-words max-w-[60%]">{value}</span>
      </div>
    </div>
  );
}

function capitalize(value: string) {
  if (!value) return "";
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function formatParticipation(type: string) {
  if (!type) return "";
  return type.charAt(0).toUpperCase() + type.slice(1);
}
