"use client";

import React from "react";

import { AlertTriangle, TrendingUp } from "lucide-react";

export const CoachWidget = () => {
    return (
        <div className="w-full px-6">
            <div className="border border-white/10 bg-[#0A0A0A] rounded-xl p-6 relative overflow-hidden">
                {/* Accent Bar */}
                <div className="absolute top-0 left-0 w-1 h-full bg-white"></div>

                <div className="flex items-start gap-3 mb-4">
                    <AlertTriangle size={18} className="text-white mt-1" />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-white">Hard Truth</h3>
                </div>

                <p className="text-xs text-zinc-300 font-mono leading-relaxed mb-4">
                    You have 3 active subscriptions (Netflix, Spotify, Prime) totaling ₹899/mo.
                    You only used Prime for 2 orders last month. Cancel it to save ₹1,799/year.
                </p>

                <div className="flex gap-3">
                    <button className="flex-1 bg-white text-black py-2 text-[10px] font-bold uppercase tracking-wider rounded hover:bg-zinc-200">
                        Details
                    </button>
                    <button className="flex-1 border border-white/20 text-white py-2 text-[10px] font-bold uppercase tracking-wider rounded hover:bg-white/5">
                        Ignore
                    </button>
                </div>
            </div>
        </div>
    );
};
