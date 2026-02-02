"use client";

import React from "react";
import { BalanceDisplay } from "@/components/dashboard/BalanceDisplay";
import { TransactionList } from "@/components/dashboard/TransactionList";
import { SMSParser } from "@/components/features/SMSParser";
import { CreditScoreGauge } from "@/components/insights/CreditScoreGauge";
import { CoachWidget } from "@/components/features/CoachWidget";
import { SpendingChart } from "@/components/insights/SpendingChart";
import { BehavioralInsight } from "@/components/insights/BehavioralInsight";
import { SubscriptionList } from "@/components/features/SubscriptionList";
import { useSMS } from "@/components/features/SMSProvider";
import { Smartphone, CheckCircle2 } from "lucide-react";

export default function Page() {
    const { balance, creditScore, transactions, addTransaction, smsConnected, connectSMS, isLoading } = useSMS();

    if (!smsConnected) {
        return (
            <div className="h-[70vh] flex flex-col items-center justify-center px-6 text-center space-y-6">
                <div className="w-20 h-20 bg-surface-highlight rounded-full flex items-center justify-center mb-4 relative">
                    <Smartphone size={40} className="text-white" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-black rounded-full flex items-center justify-center border border-white/20">
                        <span className="text-red-500 font-bold text-lg">!</span>
                    </div>
                </div>
                <div className="space-y-2">
                    <h2 className="text-xl font-bold text-white">SMS Access Required</h2>
                    <p className="text-sm text-zinc-400 max-w-[280px] mx-auto">
                        To automatically track your expenses and provide tips, we need access to your transaction SMS.
                    </p>
                </div>
                <button
                    onClick={connectSMS}
                    disabled={isLoading}
                    className="w-full max-w-[280px] bg-white text-black h-12 rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
                >
                    {isLoading ? "Verifying..." : "Allow Access"}
                </button>
                <div className="flex items-center gap-2 text-[10px] text-zinc-600">
                    <CheckCircle2 size={12} /> Encrypted & Secure
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-12 animate-in fade-in duration-500">
            <section>
                <BalanceDisplay balance={balance} />
            </section>

            <section>
                <SpendingChart />
            </section>

            <section>
                <SMSParser onNewTransaction={addTransaction} />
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
        </div>
    );
}

