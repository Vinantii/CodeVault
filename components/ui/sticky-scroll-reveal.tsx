"use client";
import React, { useRef } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

export const StickyScroll = ({
    content,
    contentClassName,
}: {
    content: {
        title: string;
        description: string;
        date: string;
        content?: React.ReactNode;
    }[];
    contentClassName?: string;
}) => {
    const [activeCard, setActiveCard] = React.useState(0);
    const containerRef = useRef<HTMLDivElement | null>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const cardLength = content.length;

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const index = Math.min(cardLength - 1, Math.floor(latest * cardLength));
        setActiveCard(index);
    });

    const backgroundColors = ["#0F172A", "#171717", "#020617"];

    return (
        <motion.div
            ref={containerRef}
            animate={{
                backgroundColor:
                    backgroundColors[activeCard % backgroundColors.length],
            }}
            className="relative min-h-screen rounded-3xl border border-white/5 transition-colors duration-500"
        >
            {/* ================= MOBILE STICKY IMAGE ================= */}
            <motion.div
                animate={{
                    backgroundColor:
                        backgroundColors[activeCard % backgroundColors.length],
                }}
                className="lg:hidden sticky top-20 z-30 px-2 pt-10 pointer-events-none"
            >
                <div className="h-56 w-full overflow-hidden rounded-[2rem] bg-gray-900 border border-white/10 shadow-xl pointer-events-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeCard}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            transition={{ duration: 0.4 }}
                            className="h-full w-full"
                        >
                            {content[activeCard]?.content}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </motion.div>


            {/* ================= DESKTOP LAYOUT ================= */}
            <div className="hidden lg:flex lg:flex-row items-start lg:gap-16 max-w-6xl mx-auto w-full p-10">
                {/* LEFT TEXT */}
                <div className="w-full max-w-lg">
                    {content.map((item, index) => (
                        <div
                            key={item.title + index}
                            className="flex flex-col min-h-[80vh] justify-start pt-0.9 pb-1"
                        >
                            <div className="space-y-6">
                                <motion.span
                                    animate={{ opacity: activeCard === index ? 1 : 0.2 }}
                                    className="inline-block rounded-full bg-blue-500/20 px-4 py-1.5 text-[11px] font-bold tracking-[0.25em] text-blue-400 uppercase border border-blue-500/20"
                                >
                                    {item.date}
                                </motion.span>

                                <motion.h2
                                    animate={{ opacity: activeCard === index ? 1 : 0.2 }}
                                    className="text-3xl font-bold text-slate-50 tracking-tight leading-[1.1]"
                                >
                                    {item.title}
                                </motion.h2>

                                <motion.p
                                    animate={{ opacity: activeCard === index ? 1 : 0.2 }}
                                    className="text-lg text-slate-400 leading-relaxed font-medium"
                                >
                                    {item.description}
                                </motion.p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* DESKTOP STICKY IMAGE */}
                <div
                    className={cn(
                        "sticky top-28 h-[17rem] w-[30rem] shrink-0 overflow-hidden rounded-[2.5rem] bg-gray-950/50 backdrop-blur-md border border-white/10 shadow-3xl",
                        contentClassName
                    )}
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeCard}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.1 }}
                            transition={{ duration: 0.4 }}
                            className="h-full w-full"
                        >
                            {content[activeCard]?.content}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* ================= MOBILE TEXT SCROLL ================= */}
            <div className="lg:hidden relative z-10 px-6 pt-40 pb-24 space-y-24">

                {content.map((item, index) => (
                    <div
                        key={item.title + index}
                        className="min-h-screen flex flex-col justify-center"
                    >
                        <div className="space-y-5">
                            <motion.span
                                animate={{ opacity: activeCard === index ? 1 : 0.3 }}
                                className="inline-block rounded-full bg-blue-500/20 px-4 py-1.5 text-[11px] font-bold tracking-[0.25em] text-blue-400 uppercase border border-blue-500/20"
                            >
                                {item.date}
                            </motion.span>

                            <motion.h2
                                animate={{ opacity: activeCard === index ? 1 : 0.3 }}
                                className="text-2xl font-bold text-white leading-tight"
                            >
                                {item.title}
                            </motion.h2>

                            <motion.p
                                animate={{ opacity: activeCard === index ? 1 : 0.3 }}
                                className="text-base text-slate-300 leading-relaxed"
                            >
                                {item.description}
                            </motion.p>
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );
};
