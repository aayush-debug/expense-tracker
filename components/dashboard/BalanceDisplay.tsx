"use client";

import React from "react";

import { motion } from "framer-motion";

export const BalanceDisplay = ({ balance }: { balance: number }) => {
    return (
        <div className="flex flex-col items-center justify-center py-12">
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs uppercase tracking-[0.2em] text-secondary mb-2"
            >
                Current Net Worth
            </motion.p>
            <motion.h1
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 100 }}
                className="text-6xl font-mono font-light tracking-tighter"
            >
                ₹{balance.toLocaleString('en-IN')}
            </motion.h1>
            <div className="mt-4 flex gap-2">
                <span className="px-3 py-1 bg-surface-highlight rounded-full text-[10px] uppercase tracking-wider">
                    Safe
                </span>
                <span className="px-3 py-1 border border-surface-highlight rounded-full text-[10px] uppercase tracking-wider text-secondary">
                    +4.2% This Week
                </span>
            </div>
        </div>
    );
};
