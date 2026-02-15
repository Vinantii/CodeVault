"use client";

import { useRouter } from "next/navigation";
import { Calendar, MapPin, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

type Event = {
    id: string;
    name: string;
    college_name: string;
    registration_start: string;
    registration_end: string;
    end_datetime: string;
};

type DashboardEventsProps = {
    events: Event[];
};

export default function DashboardEvents({ events }: DashboardEventsProps) {
    const router = useRouter();
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollContainerRef.current) {
            const scrollAmount = 400;
            const newScrollLeft =
                scrollContainerRef.current.scrollLeft +
                (direction === "left" ? -scrollAmount : scrollAmount);
            scrollContainerRef.current.scrollTo({
                left: newScrollLeft,
                behavior: "smooth",
            });
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
        });
    };

    if (!events || events.length === 0) {
        return (
            <div className="space-y-4">
                <h2 className="text-4xl font-bold text-white text-center">Upcoming Events</h2>
                <div className="p-8 rounded-2xl border border-white/10 bg-zinc-900/30 backdrop-blur-sm text-center">
                    <p className="text-zinc-400 text-sm">No upcoming events at the moment.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Centered Header */}
            <h2 className="text-4xl font-bold text-white text-center mb-8">Upcoming Events</h2>

            {/* Horizontal Scrollable Container */}
            <div className="relative -mx-2">
                <div
                    ref={scrollContainerRef}
                    className="flex gap-4 overflow-x-auto px-2 py-2 snap-x snap-mandatory hide-scrollbar"
                    style={{
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                    }}
                >
                    {events.map((event, index) => (
                        <div
                            key={event.id}
                            className="flex-none w-[340px] snap-start group"
                            style={{
                                animationDelay: `${index * 100}ms`,
                            }}
                        >
                            <div
                                onClick={() => router.push(`/events/${event.id}`)}
                                className="relative h-full p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-900/90 to-zinc-950/90 backdrop-blur-sm cursor-pointer transition-all duration-300 hover:border-[#EDCBA8]/30 hover:shadow-[0_0_30px_-5px_rgba(237,203,168,0.2)] hover:-translate-y-1 overflow-hidden"
                            >
                                {/* Animated Background Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#EDCBA8]/0 via-[#EDCBA8]/0 to-[#EDCBA8]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                {/* Glowing Orb Effect */}
                                <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#EDCBA8]/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                {/* Content */}
                                <div className="relative z-10 flex flex-col h-full">
                                    {/* Event Name */}
                                    <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-[#EDCBA8] transition-colors">
                                        {event.name}
                                    </h3>

                                    {/* Location */}
                                    <div className="flex items-start gap-2 mb-4">
                                        <MapPin className="w-4 h-4 text-zinc-400 mt-0.5 flex-shrink-0" />
                                        <p className="text-sm text-zinc-400 line-clamp-2">
                                            {event.college_name}
                                        </p>
                                    </div>

                                    {/* Dates Section */}
                                    <div className="mt-auto space-y-3">
                                        <div className="flex items-center gap-2 text-sm">
                                            <Calendar className="w-4 h-4 text-[#EDCBA8]" />
                                            <div className="flex flex-col">
                                                <span className="text-zinc-500 text-xs">Registration</span>
                                                <span className="text-white font-medium">
                                                    {formatDate(event.registration_start)} - {formatDate(event.registration_end)}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 text-sm">
                                            <Calendar className="w-4 h-4 text-emerald-400" />
                                            <div className="flex flex-col">
                                                <span className="text-zinc-500 text-xs">Event Date</span>
                                                <span className="text-white font-medium">
                                                    {formatDate(event.end_datetime)}
                                                </span>
                                            </div>
                                        </div>

                                        {/* CTA Button */}
                                        <button className="w-full mt-4 px-4 py-3 rounded-xl bg-[#EDCBA8]/10 hover:bg-[#EDCBA8]/20 border border-[#EDCBA8]/20 hover:border-[#EDCBA8]/40 text-[#EDCBA8] font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 group/btn">
                                            View Details
                                            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Navigation Arrows Below Cards */}
            {events.length > 1 && (
                <div className="flex justify-center gap-2 mt-6">
                    <button
                        onClick={() => scroll("left")}
                        className="p-2 rounded-lg bg-zinc-800/50 hover:bg-zinc-700/50 border border-white/10 transition-colors"
                        aria-label="Scroll left"
                    >
                        <ChevronLeft className="w-5 h-5 text-white" />
                    </button>
                    <button
                        onClick={() => scroll("right")}
                        className="p-2 rounded-lg bg-zinc-800/50 hover:bg-zinc-700/50 border border-white/10 transition-colors"
                        aria-label="Scroll right"
                    >
                        <ChevronRight className="w-5 h-5 text-white" />
                    </button>
                </div>
            )}

            {/* Custom CSS for hiding scrollbar */}
            <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
        </div>
    );
}
