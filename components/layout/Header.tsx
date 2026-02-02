"use client";

import React from "react";

// In a real app, this state might come from a context
export function Header({ smsActive = false }: { smsActive?: boolean }) {
    return (
        <header className="fixed top-0 w-[420px] max-w-full z-50 bg-background/80 backdrop-filter backdrop-blur-lg px-6 py-4 flex justify-between items-center border-b border-white/5">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg shadow-white/10">
                <span className="text-black font-bold text-xs">F</span>
            </div>
            <div className="text-[10px] bg-surface-highlight px-3 py-1 rounded-full text-zinc-400 border border-white/5">
                SMS Access: <span className={smsActive ? "text-success" : "text-yellow-500"}>{smsActive ? "Active" : "Pending"}</span>
            </div>
        </header>
    );
}
