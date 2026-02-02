"use client";

import React from "react";

import { Transaction } from "@/types";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import clsx from "clsx";

export const TransactionList = ({ transactions }: { transactions: Transaction[] }) => {
    return (
        <div className="w-full px-6">
            <div className="flex justify-between items-end mb-6">
                <h2 className="text-sm uppercase tracking-widest text-secondary">Recent Logs</h2>
                <button className="text-[10px] uppercase border-b border-white pb-0.5 hover:opacity-70 transition-opacity">View All</button>
            </div>

            <div className="space-y-4">
                {transactions.map((t) => (
                    <div key={t.id} className="group flex justify-between items-center py-4 border-b border-surface-highlight hover:bg-surface-highlight/30 transition-colors px-2 -mx-2 rounded-lg cursor-pointer">
                        <div className="flex items-center gap-4">
                            <div className={clsx("p-2 rounded-full", t.type === 'DEBIT' ? "bg-surface text-secondary" : "bg-white text-black")}>
                                {t.type === 'DEBIT' ? <ArrowUpRight size={16} /> : <ArrowDownLeft size={16} />}
                            </div>
                            <div>
                                <p className="font-medium text-sm text-white">{t.merchant}</p>
                                <p className="text-[10px] text-zinc-500 uppercase tracking-wide">{t.category} • {new Date(t.date).toLocaleDateString()}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className={clsx("font-mono font-medium", t.type === 'DEBIT' ? "text-white" : "text-success")}>
                                {t.type === 'DEBIT' ? "-" : "+"}₹{t.amount}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
