"use client";

import React from "react";

import { useState } from "react";
import { BalanceDisplay } from "@/components/dashboard/BalanceDisplay";
import { TransactionList } from "@/components/dashboard/TransactionList";
import { SMSParser } from "@/components/features/SMSParser";
import { CreditScoreGauge } from "@/components/insights/CreditScoreGauge";
import { CoachWidget } from "@/components/features/CoachWidget";
import { SpendingChart } from "@/components/insights/SpendingChart";
import { BehavioralInsight } from "@/components/insights/BehavioralInsight";
import { SubscriptionList } from "@/components/features/SubscriptionList";
import { Transaction } from "@/types";
import { Home, PieChart, GraduationCap, User } from "lucide-react";
import Link from "next/link";

export default function Page() {
    const [balance, setBalance] = useState(12450);
    const [creditScore, setCreditScore] = useState(720);
    const [transactions, setTransactions] = useState<Transaction[]>([
        { id: '1', amount: 399, type: 'DEBIT', merchant: 'Spotify', date: new Date().toISOString(), category: 'SUBSCRIPTION' },
        { id: '2', amount: 1200, type: 'DEBIT', merchant: 'Zomato', date: new Date(Date.now() - 86400000).toISOString(), category: 'FOOD' },
    ]);

    const handleNewTransaction = (t: Transaction) => {
        setTransactions([t, ...transactions]);
        if (t.type === 'DEBIT') {
            setBalance(prev => prev - t.amount);
            setCreditScore(prev => Math.max(300, prev - 1));
        } else {
            setBalance(prev => prev + t.amount);
            setCreditScore(prev => Math.min(900, prev + 5));
        }
    };

    return (
        <div className="min-h-screen bg-background text-primary pb-32">
            {/* Header */}
            <header className="fixed top-0 w-[420px] max-w-full z-50 bg-background/80 backdrop-filter backdrop-blur-lg px-6 py-4 flex justify-between items-center border-b border-white/5">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <span className="text-black font-bold text-xs">F</span>
                </div>
                <div className="text-[10px] bg-surface-highlight px-3 py-1 rounded-full text-zinc-400">
                    SMS Access: <span className="text-success">Active</span>
                </div>
            </header>

            {/* Main Content */}
            <main className="pt-24 space-y-12">

                <section>
                    <BalanceDisplay balance={balance} />
                </section>

                <section>
                    <SpendingChart />
                </section>

                <section>
                    <SMSParser onNewTransaction={handleNewTransaction} />
                </section>

                <section>
                    <TransactionList transactions={transactions} />
                </section>

                <section className="space-y-6">
                    <CoachWidget />
                    <BehavioralInsight />
                    <SubscriptionList />
                </section>

                <section className="px-6">
                    <h2 className="text-sm uppercase tracking-widest text-secondary mb-6 text-center">Financial Health</h2>
                    <div className="bg-surface-highlight/10 rounded-2xl p-6 border border-white/5">
                        <CreditScoreGauge score={creditScore} />
                        <div className="mt-8 text-center space-y-2">
                            <h4 className="text-xs font-bold uppercase">Coach's Verdict</h4>
                            <p className="text-xs text-secondary leading-relaxed">
                                Subscription costs are higher than average for your demographic.
                                Consider cancelling unused services to boost your monthly savings rate.
                            </p>
                        </div>
                    </div>
                </section>

            </main>

            {/* Navigation */}
            <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[380px] bg-[#1A1A1A] rounded-2xl flex justify-between items-center px-6 py-4 shadow-2xl shadow-black/50 border border-white/10 z-50">
                <Link href="#" className="flex flex-col items-center gap-1 text-white">
                    <Home size={20} className="stroke-white" />
                </Link>
                <Link href="#" className="flex flex-col items-center gap-1 text-zinc-500 hover:text-white transition-colors">
                    <PieChart size={20} />
                </Link>
                <Link href="#" className="flex flex-col items-center gap-1 text-zinc-500 hover:text-white transition-colors">
                    <GraduationCap size={20} />
                </Link>
                <Link href="#" className="flex flex-col items-center gap-1 text-zinc-500 hover:text-white transition-colors">
                    <User size={20} />
                </Link>
            </nav>
        </div>
    );
}
