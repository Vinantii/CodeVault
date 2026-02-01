"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function EventDetails({ event }: { event: any }) {
  const router = useRouter();
  const supabase = createClient();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });
  }, []);

  const handleRegister = () => {
    if (!user) {
      localStorage.setItem(
        "postLoginRedirect",
        `/events/${event.id}/register`
      );
      router.push("/login");
    } else {
      router.push(`/events/${event.id}/register`);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">

      {/* HEADER */}
      <section>
        <h1 className="text-4xl font-bold">{event.name}</h1>
        <p className="text-gray-600">{event.college_name}</p>
      </section>

      {/* DESCRIPTION */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">About the Event</h2>
        <p className="text-gray-700 whitespace-pre-line">
          {event.description || "No description provided."}
        </p>
      </section>

      {/* DETAILS */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Info label="Mode" value={capitalize(event.mode)} />

        <Info
          label="Venue / Platform"
          value={
            event.mode === "offline"
              ? event.venue_address
              : event.mode === "online"
              ? event.online_link
              : `${event.venue_address} + ${event.online_link}`
          }
        />

        <Info label="Starts On" value={formatDate(event.start_datetime)} />
        <Info label="Ends On" value={formatDate(event.end_datetime)} />
        <Info label="Registration Opens" value={formatDate(event.registration_start)} />
        <Info label="Registration Closes" value={formatDate(event.registration_end)} />
        <Info label="Participation Type" value={capitalize(event.participation_type)} />
        <Info
          label="Max Participants"
          value={event.max_participants?.toString() || "No limit"}
        />
        <Info
          label="Registration Fee"
          value={event.registration_fee === 0 ? "Free" : `₹${event.registration_fee}`}
        />
      </section>

      {/* CONTACTS */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Contact</h2>
        <ul className="space-y-1">
          {event.contact_phones.map((p: string, i: number) => (
            <li key={i}>📞 {p}</li>
          ))}
          {event.contact_emails.map((e: string, i: number) => (
            <li key={i}>✉️ {e}</li>
          ))}
        </ul>
      </section>

      {/* REGISTER */}
      <div className="sticky bottom-0 bg-white border-t py-4 flex justify-end">
        <button
          onClick={handleRegister}
          className="px-8 py-3 bg-black text-white rounded-lg"
        >
          Register Now
        </button>
      </div>
    </div>
  );
}

/* Helpers */

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}

function formatDate(date: string) {
  return new Date(date).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
