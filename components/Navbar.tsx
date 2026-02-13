"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Trophy, LogIn, UserPlus, LogOut, LayoutDashboard, Menu, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

import {
    Navbar as ResizableNavbar,
    NavBody,
    NavItems,
    MobileNav,
    MobileNavHeader,
    MobileNavMenu,
    MobileNavToggle,
    NavbarButton,
} from "@/components/ui/resizable-navbar";

const AuthToggle = ({ user }: { user: any }) => {
    const router = useRouter();
    const supabase = createClient();
    const [active, setActive] = useState<string | null>(null);

    const loggedOutItems: { name: string; href: string; icon: React.ReactNode; onClick?: () => void }[] = [
        { name: "Sign In", href: "/auth/login", icon: <LogIn size={14} /> },
        { name: "Sign Up", href: "/auth/sign-up", icon: <UserPlus size={14} /> },
    ];

    const loggedInItems: { name: string; href: string; icon: React.ReactNode; onClick?: () => Promise<void> }[] = [
        { name: "Dashboard", href: "/protected/dashboard", icon: <LayoutDashboard size={14} /> },
        {
            name: "Sign Out", href: "#", onClick: async () => {
                await supabase.auth.signOut();
                router.push("/");
                router.refresh();
            }, icon: <LogOut size={14} />
        },
    ];

    const items = (user ? loggedInItems : loggedOutItems) as Array<{ name: string; href: string; icon: React.ReactNode; onClick?: () => any }>;

    return (
        <div
            className="relative flex items-center rounded-full border border-[#EDCBA8]/20 bg-black/40 backdrop-blur-md p-1 overflow-hidden"
            onMouseLeave={() => setActive(null)}
        >
            {items.map((item) => {
                const isActive = active === item.name;

                return (
                    <div key={item.name} className="relative">
                        {item.onClick ? (
                            <button
                                onClick={item.onClick}
                                onMouseEnter={() => setActive(item.name)}
                                className="relative px-5 py-1.5 text-xs font-bold uppercase tracking-widest z-10 flex items-center gap-2 transition-colors duration-300"
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="authHighlight"
                                        className="absolute inset-0 rounded-full bg-[#EDCBA8]"
                                        transition={{
                                            type: "spring",
                                            stiffness: 450,
                                            damping: 32,
                                        }}
                                    />
                                )}
                                <span className={`relative z-20 flex items-center gap-2 ${isActive ? "text-black" : "text-[#EDCBA8]"}`}>
                                    {item.icon}
                                    {item.name}
                                </span>
                            </button>
                        ) : (
                            <Link
                                href={item.href}
                                onMouseEnter={() => setActive(item.name)}
                                className="relative px-5 py-1.5 text-xs font-bold uppercase tracking-widest z-10 flex items-center gap-2 transition-colors duration-300"
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="authHighlight"
                                        className="absolute inset-0 rounded-full bg-[#EDCBA8]"
                                        transition={{
                                            type: "spring",
                                            stiffness: 450,
                                            damping: 32,
                                        }}
                                    />
                                )}
                                <span className={`relative z-20 flex items-center gap-2 ${isActive ? "text-black" : "text-[#EDCBA8]"}`}>
                                    {item.icon}
                                    {item.name}
                                </span>
                            </Link>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

const Logo = () => {
    return (
        <Link
            href="/"
            className="relative z-20 flex items-center gap-3 group"
        >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#1E293B] to-[#0D0D10] border border-[#EDCBA8]/20 flex items-center justify-center shadow-2xl group-hover:border-[#EDCBA8]/40 transition-all overflow-hidden relative">
                <div className="absolute inset-0 bg-[#EDCBA8]/5 group-hover:bg-[#EDCBA8]/10 transition-colors"></div>
                <Trophy size={20} className="text-[#EDCBA8] relative z-10" strokeWidth={1.5} />
            </div>
            <div className="flex flex-col">
                <span className="text-xs font-black tracking-[0.3em] text-white uppercase group-hover:text-[#EDCBA8] transition-colors leading-none">
                    DCG
                </span>
                <span className="text-[7px] font-bold tracking-[0.2em] text-[#94A3B8] uppercase mt-1">
                    Consulting
                </span>
            </div>
        </Link>
    );
};

export default function Navbar() {
    const router = useRouter();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [user, setUser] = useState<any>(null);
    const [scrolled, setScrolled] = useState(false);
    const supabase = createClient();

    useEffect(() => {
        const getUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setUser(user);
        };
        getUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });

        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);

        return () => {
            subscription.unsubscribe();
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const navItems = [
        { name: "Home", link: "/" },
        { name: "About Us", link: "/about" },
        { name: "Events", link: "/events" },
        { name: "Team", link: "/team" },
        { name: "Contact", link: "/contact" },
    ];

    return (
        <ResizableNavbar className={`transition-all duration-500 ${scrolled ? "pt-2" : "pt-6"}`}>
            <NavBody className="bg-transparent shadow-none justify-center">
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className={`flex items-center gap-12 rounded-full border border-[#EDCBA8]/10 bg-black/60 px-6 py-2.5 backdrop-blur-xl transition-all duration-500 ${scrolled ? "shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] border-[#EDCBA8]/20" : ""}`}
                >
                    <Logo />

                    <div className="hidden lg:flex items-center gap-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.link}
                                className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8] hover:text-white transition-all relative group"
                            >
                                {item.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#EDCBA8] transition-all group-hover:w-full"></span>
                            </Link>
                        ))}
                    </div>

                    <div className="hidden lg:flex items-center">
                        <AuthToggle user={user} />
                    </div>

                    <div className="lg:hidden flex items-center">
                        <MobileNavToggle isOpen={isMobileMenuOpen} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
                    </div>
                </motion.div>
            </NavBody>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        className="fixed inset-0 z-50 lg:hidden p-4"
                    >
                        <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={() => setIsMobileMenuOpen(false)} />

                        <div className="relative bg-[#0D0D10] border border-[#EDCBA8]/10 rounded-[2rem] p-8 flex flex-col gap-8 h-fit mt-20">
                            <div className="flex justify-between items-center border-b border-[#1E293B] pb-6">
                                <Logo />
                                <button onClick={() => setIsMobileMenuOpen(false)} className="text-[#94A3B8]">
                                    <X size={24} />
                                </button>
                            </div>

                            <nav className="flex flex-col gap-6">
                                {navItems.map((item, idx) => (
                                    <Link
                                        key={idx}
                                        href={item.link}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-sm font-black uppercase tracking-[0.3em] text-[#94A3B8] hover:text-[#EDCBA8] transition-colors"
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </nav>

                            <div className="flex flex-col gap-4 pt-4">
                                {user ? (
                                    <>
                                        <Link
                                            href="/protected/dashboard"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="w-full bg-[#EDCBA8] text-black py-4 rounded-2xl font-black uppercase tracking-widest text-center text-xs"
                                        >
                                            Dashboard
                                        </Link>
                                        <button
                                            onClick={async () => {
                                                await supabase.auth.signOut();
                                                setIsMobileMenuOpen(false);
                                                router.push("/");
                                                router.refresh();
                                            }}
                                            className="w-full bg-white/5 border border-white/10 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-center text-xs"
                                        >
                                            Sign Out
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href="/auth/login"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="w-full bg-white/5 border border-white/10 text-[#EDCBA8] py-4 rounded-2xl font-black uppercase tracking-widest text-center text-xs"
                                        >
                                            Sign In
                                        </Link>
                                        <Link
                                            href="/auth/sign-up"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="w-full bg-[#EDCBA8] text-black py-4 rounded-2xl font-black uppercase tracking-widest text-center text-xs"
                                        >
                                            Sign Up
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </ResizableNavbar>
    );
}

