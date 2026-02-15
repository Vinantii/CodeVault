"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";

const content = [
    {
        title: "CaseCracker 2023 – Inter-College Case Study Competition",
        description:
            "Flagship event where 80+ teams participated to solve real-world business cases. Final round judged by industry consultants from KPMG and Deloitte. Winners received internship opportunities & certificates.",
        date: "12 Nov, 2023",
        content: (
            <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] text-white font-bold text-2xl shadow-inner">
                CaseCracker 2023
            </div>
        ),
    },
    {
        title: "Consulting Bootcamp – 2 Week Intensive Training",
        description:
            "Members were trained on market analysis, business frameworks, competitor research & presentation skills. Delivered by alumni working in McKinsey & Accenture. Participants solved weekly assignments & mock interviews.",
        date: "5 Aug, 2024",
        content: (
            <div className="flex h-full w-full items-center justify-center text-white overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=600"
                    className="h-full w-full object-cover"
                    alt="Consulting Bootcamp"
                />
            </div>
        ),
    },
    {
        title: "Workshops on Data Driven Decision Making",
        description:
            "Hands-on workshop for students teaching Excel modelling, pricing strategy, and data-backed problem solving. 120+ attendees, including students from DJSCE & neighboring colleges.",
        date: "18 Oct, 2023",
        content: (
            <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--orange-500),var(--yellow-500))] text-white font-bold text-2xl shadow-inner">
                Data Workshop
            </div>
        ),
    },
];

export default function StickyScrollRevealDemo() {
    return (
        <div className="w-full py-4">
            <section id="events-past" data-nav="Events" className="scroll-mt-24 text-white text-center pt-[16px] sm:pt-32 pb-10 bg-black">
                <h2 className="text-5xl font-bold tracking-tight">Past Events</h2>
            </section>

            <StickyScroll content={content} />
        </div>
    );
}
