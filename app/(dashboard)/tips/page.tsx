"use client";

import React from "react";
import { Lightbulb, TrendingUp, PiggyBank, ArrowRight, Wallet } from "lucide-react";

export default function TipsPage() {
    const tips = [
        {
            title: "The 50/30/20 Rule",
            description: "Allocate 50% to needs, 30% to wants, and 20% to savings.",
            icon: <PieChartIcon />,
            color: "text-blue-400",
            bg: "bg-blue-400/10"
        },
        {
            title: "Audit Subscriptions",
            description: "You spent ₹2,400 on unused subscriptions last month.",
            icon: <TrendingUp size={20} />,
            color: "text-red-400",
            bg: "bg-red-400/10"
        },
        {
            title: "Emergency Fund",
            description: "Aim for 3-6 months of expenses. You are 40% there.",
            icon: <PiggyBank size={20} />,
            color: "text-green-400",
            bg: "bg-green-400/10"
        }
    ];

    return (
        <div className="px-6 space-y-8 animate-in slide-in-from-right duration-500">
            <div className="space-y-2">
                <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                    <Lightbulb className="text-yellow-400 fill-yellow-400/20" />
                    Money Coach
                </h1>
                <p className="text-sm text-zinc-400">
                    Smart strategies to maximize your wealth.
                </p>
            </div>

            <div className="space-y-4">
                {tips.map((tip, i) => (
                    <div key={i} className="group p-5 rounded-2xl bg-surface-highlight/10 border border-white/5 hover:border-white/10 transition-all hover:bg-surface-highlight/20 cursor-pointer">
                        <div className="flex items-start justify-between mb-3">
                            <div className={`p-2 rounded-lg ${tip.bg} ${tip.color}`}>
                                {tip.icon}
                            </div>
                            <ArrowRight size={16} className="text-zinc-600 group-hover:text-white transition-colors -rotate-45 group-hover:rotate-0" />
                        </div>
                        <h3 className="text-base font-bold text-white mb-1">{tip.title}</h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                            {tip.description}
                        </p>
                    </div>
                ))}
            </div>

            <div className="bg-gradient-to-br from-indigo-900 to-violet-900 rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />

                <h3 className="text-lg font-bold text-white mb-2 relative z-10">Savings Challenge</h3>
                <p className="text-xs text-indigo-200 mb-6 relative z-10">
                    Save ₹500 every week for a year to accumulate ₹26,000 extra.
                </p>
                <button className="bg-white text-indigo-900 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider relative z-10 hover:scale-105 transition-transform">
                    Start Challenge
                </button>
            </div>
        </div>
    );
}

function PieChartIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
            <path d="M22 12A10 10 0 0 0 12 2v10z" />
        </svg>
    )
}
