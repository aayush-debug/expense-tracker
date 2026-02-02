"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PieChart, GraduationCap, User } from "lucide-react";
import clsx from "clsx";

export function BottomNav() {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[380px] bg-[#1A1A1A] rounded-2xl flex justify-between items-center px-6 py-4 shadow-2xl shadow-black/50 border border-white/10 z-50">
            <Link href="/" className={clsx("flex flex-col items-center gap-1 transition-colors", isActive("/") ? "text-white" : "text-zinc-500 hover:text-white")}>
                <Home size={20} className={isActive("/") ? "stroke-white" : ""} />
            </Link>
            <Link href="/stats" className={clsx("flex flex-col items-center gap-1 transition-colors", isActive("/stats") ? "text-white" : "text-zinc-500 hover:text-white")}>
                <PieChart size={20} />
            </Link>
            <Link href="/tips" className={clsx("flex flex-col items-center gap-1 transition-colors", isActive("/tips") ? "text-white" : "text-zinc-500 hover:text-white")}>
                <GraduationCap size={20} />
            </Link>
            <Link href="/account" className={clsx("flex flex-col items-center gap-1 transition-colors", isActive("/account") ? "text-white" : "text-zinc-500 hover:text-white")}>
                <User size={20} />
            </Link>
        </nav>
    );
}
