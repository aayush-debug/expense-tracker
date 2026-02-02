"use client";

import { motion } from "framer-motion";

export const CreditScoreGauge = ({ score }: { score: number }) => {
    // Score range 300-900.
    const normalized = Math.min(Math.max((score - 300) / (900 - 300), 0), 1);
    const circumference = 2 * Math.PI * 40; // r=40
    const strokeDashoffset = circumference - (normalized * circumference);

    return (
        <div className="relative w-full aspect-square flex flex-col items-center justify-center">
            <div className="relative w-48 h-48">
                <svg className="w-full h-full -rotate-90">
                    {/* Background Circle */}
                    <circle
                        cx="50%" cy="50%" r="40"
                        fill="none"
                        stroke="#262626"
                        strokeWidth="8"
                        className="w-full h-full"
                    />
                    {/* Progress Circle */}
                    <motion.circle
                        cx="50%" cy="50%" r="40"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="8"
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        strokeDasharray={circumference}
                        strokeLinecap="round"
                        className="w-full h-full"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-mono font-bold">{score}</span>
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 mt-1">Credit Score</span>
                    <div className={`mt-2 px-2 py-0.5 rounded text-[10px] bg-white/10 ${score > 750 ? 'text-success' : 'text-warning'}`}>
                        {score > 750 ? "EXCELLENT" : "BUILDING"}
                    </div>
                </div>
            </div>
        </div>
    );
};
