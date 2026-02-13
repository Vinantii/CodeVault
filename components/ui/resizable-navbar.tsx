"use client";
import React from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";

export const Navbar = ({ children, className }: { children: React.ReactNode; className?: string }) => {
    return (
        <header className={cn("fixed top-0 left-0 right-0 z-50 w-full", className)}>
            {children}
        </header>
    );
};

export const NavBody = ({ children, className }: { children: React.ReactNode; className?: string }) => {
    return (
        <div className={cn("max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", className)}>
            <div className="flex items-center justify-center h-16 sm:h-20">
                {children}
            </div>
        </div>
    );
};

export const NavItems = ({ items, className }: { items: { name: string; link: string }[]; className?: string }) => {
    return (
        <nav className={cn("hidden lg:flex items-center space-x-8", className)}>
            {items.map((item) => (
                <Link
                    key={item.name}
                    href={item.link}
                    className="text-sm font-medium text-white/70 hover:text-white transition-colors"
                >
                    {item.name}
                </Link>
            ))}
        </nav>
    );
};

export const MobileNav = ({ children, className }: { children: React.ReactNode; className?: string }) => {
    return <div className={cn("lg:hidden", className)}>{children}</div>;
};

export const MobileNavHeader = ({ children, className }: { children: React.ReactNode; className?: string }) => {
    return (
        <div className={cn("flex items-center justify-between px-4 h-16 bg-black/60 backdrop-blur border-b border-[#1E293B]", className)}>
            {children}
        </div>
    );
};

export const MobileNavToggle = ({ isOpen, onClick }: { isOpen: boolean; onClick: () => void }) => {
    return (
        <button
            onClick={onClick}
            className="p-2 rounded-md text-white/70 hover:text-white focus:outline-none"
        >
            {isOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
            )}
        </button>
    );
};

export const MobileNavMenu = ({ isOpen, children, onClose }: { isOpen: boolean; children: React.ReactNode; onClose: () => void }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 lg:hidden">
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
            <nav className="fixed top-16 left-0 right-0 bottom-0 bg-[#0D0D10] px-6 py-8 space-y-6 overflow-y-auto border-t border-[#1E293B]">
                {children}
            </nav>
        </div>
    );
};

export const NavbarButton = ({ children, href, className, variant }: { children: React.ReactNode; href: string; className?: string; variant?: string }) => {
    return (
        <Link
            href={href}
            className={cn(
                "inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-bold transition-all active:scale-[0.98]",
                variant === "secondary" ? "" : "bg-[#EDCBA8] text-black",
                className
            )}
        >
            {children}
        </Link>
    );
};
