"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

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

// Define interface to fix the TypeScript 'onClick' error
interface AuthItem {
    name: string;
    href: string;
    onClick?: (e: React.MouseEvent) => Promise<void> | void;
}

const AuthToggle = ({ user }: { user: any }) => {
    const router = useRouter();
    const supabase = createClient();
    const defaultTab = user ? "Dashboard" : "Sign Up";
    const [active, setActive] = useState(defaultTab);

    const loggedOutItems: AuthItem[] = [
        { name: "Sign In", href: "/auth/login" },
        { name: "Sign Up", href: "/auth/sign-up" },
    ];

    const loggedInItems: AuthItem[] = [
        { name: "Dashboard", href: "/protected/dashboard" },
        {
            name: "Sign Out",
            href: "#",
            onClick: async (e: React.MouseEvent) => {
                e.preventDefault();
                await supabase.auth.signOut();
                router.push("/");
                router.refresh();
            }
        },
    ];

    const items = user ? loggedInItems : loggedOutItems;

    return (
        <div
            className="
        relative flex items-center
        rounded-full border border-[#EDCBA8]
        bg-black/40 backdrop-blur-md
        p-1 overflow-hidden
      "
            onMouseLeave={() => setActive(defaultTab)}
        >
            {items.map((item) => {
                const isActive = active === item.name;

                return (
                    <a
                        key={item.name}
                        href={item.href}
                        onClick={item.onClick}
                        onMouseEnter={() => setActive(item.name)}
                        className="relative px-5 py-1.5 text-sm font-semibold z-10"
                    >
                        {/* Sliding Capsule */}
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

                        {/* Text */}
                        <span
                            className={`
                relative z-20 transition-colors duration-200
                ${isActive ? "text-black" : "text-white"}
              `}
                        >
                            {item.name}
                        </span>
                    </a>
                );
            })}
        </div>
    );
};

export default function Navbar() {
    const router = useRouter();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [user, setUser] = useState<any>(null);
    const [activeSection, setActiveSection] = useState<string>("/#hero");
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

        // SECTION OBSERVER FOR HIGHLIGHTING
        const sectionIds = ["hero", "about", "events", "team", "contact"];
        const observerOptions = {
            root: null,
            rootMargin: "-20% 0px -70% 0px",
            threshold: 0
        };

        const observerCallback = (entries: IntersectionObserverEntry[]) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(`/#${entry.target.id}`);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        sectionIds.forEach((id) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });

        // Update active section on hash change
        const handleHashChange = () => {
            if (window.location.hash) {
                setActiveSection(`/${window.location.hash}`);
            }
        };
        window.addEventListener("hashchange", handleHashChange);

        return () => {
            subscription.unsubscribe();
            observer.disconnect();
            window.removeEventListener("hashchange", handleHashChange);
        };
    }, []);

    const navItems = [
        { name: "Home", link: "/#hero" },
        { name: "About Us", link: "/#about" },
        { name: "Events", link: "/#events" },
        { name: "Team", link: "/#team" },
        { name: "Contact", link: "/#contact" },
    ];

    return (
        <ResizableNavbar>
            <NavBody className="bg-transparent shadow-none justify-center">
                <div className="flex items-center gap-20 rounded-full border border-[#4f4f4f]/90 bg-black/60 px-4 py-2 backdrop-blur">
                    <div className="flex items-center gap-4">
                        <Logo />
                    </div>
                    <NavItems
                        items={navItems}
                        className="static inset-auto w-auto flex-none"
                        activeItem={activeSection}
                    />
                    <div className="hidden lg:flex items-center">
                        <AuthToggle user={user} />
                    </div>
                </div>
            </NavBody>

            <MobileNav className="lg:hidden">
                <MobileNavHeader>
                    <Logo />
                    <MobileNavToggle isOpen={isMobileMenuOpen} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
                </MobileNavHeader>
                <MobileNavMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)}>
                    {navItems.map((item, idx) => {
                        const isActive = activeSection === item.link || (activeSection === "" && item.link === "/#hero");
                        return (
                            <a
                                key={idx}
                                href={item.link}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={cn(
                                    "text-lg font-medium transition-colors duration-200 flex items-center gap-2",
                                    isActive ? "text-white" : "text-[#EDCBA8]/60 hover:text-[#EDCBA8]"
                                )}
                            >
                                {isActive && <div className="w-1.5 h-1.5 rounded-full bg-[#EDCBA8]" />}
                                {item.name}
                            </a>
                        );
                    })}
                    <div className="flex w-full flex-col gap-3 pt-2">
                        {user ? (
                            <>
                                <NavbarButton
                                    href="/protected/dashboard"
                                    className="w-full border border-[#3f3f3f] text-[#EDCBA8] bg-transparent hover:bg-[#EDCBA8]/10 font-bold text-center flex justify-center items-center"
                                    variant="secondary"
                                >
                                    Dashboard
                                </NavbarButton>
                                <button
                                    onClick={async () => {
                                        await supabase.auth.signOut();
                                        setIsMobileMenuOpen(false);
                                        router.push("/");
                                        router.refresh();
                                    }}
                                    className="w-full bg-[#3A4237] text-white hover:bg-[#EDCBA8]/90 font-bold border-none py-2 px-4 rounded-md transition-colors"
                                >
                                    Sign Out
                                </button>
                            </>
                        ) : (
                            <>
                                <NavbarButton
                                    href="/auth/login"
                                    className="w-full border border-[#3f3f3f] text-[#EDCBA8] bg-transparent hover:bg-[#EDCBA8]/10 font-bold text-center flex justify-center items-center"
                                    variant="secondary"
                                >
                                    Sign In
                                </NavbarButton>
                                <NavbarButton
                                    href="/auth/sign-up"
                                    className="w-full bg-[#3A4237] text-white hover:bg-[#EDCBA8]/90 font-bold border-none text-center flex justify-center items-center"
                                >
                                    Sign Up
                                </NavbarButton>
                            </>
                        )}
                    </div>
                </MobileNavMenu>
            </MobileNav>
        </ResizableNavbar>
    );
}

import Link from "next/link";
import Image from "next/image";
import logo from "./images/logo.jpg";

const Logo = () => {
    return (
        <Link
            href="/"
            className="relative z-20 mr-4 flex items-center space-x-3 px-2 py-1 text-sm font-normal text-white"
        >
            <div className="h-10 w-10 rounded-full bg-[#EDCBA8] flex items-center justify-center overflow-hidden">
                <Image src={logo} alt="DCG Logo" width={60} height={60} className="object-cover" />
            </div>
            <span className="font-bold text-xl tracking-tighter text-white">DCG</span>
        </Link>
    );
};