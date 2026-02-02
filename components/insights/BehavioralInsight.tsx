"use client";

import { Moon, Clock } from "lucide-react";

export const BehavioralInsight = () => {
    return (
        <div className="w-full px-6">
            <div className="bg-surface-highlight/5 border border-white/5 rounded-xl p-5 flex items-center justify-between">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-2">
                        <Moon size={14} className="text-zinc-500" />
                        <h4 className="text-[10px] uppercase tracking-widest text-zinc-500">Night Owl Spender</h4>
                    </div>
                    <p className="text-sm font-medium text-white leading-snug">
                        <span className="text-white font-bold border-b border-white">72%</span> of your discretionary spending happens after <span className="font-mono">10:00 PM</span>.
                    </p>
                </div>
                <div className="h-10 w-10 rounded-full border border-dashed border-white/20 flex items-center justify-center">
                    <Clock size={16} className="text-white/50" />
                </div>
            </div>
        </div>
    );
};
