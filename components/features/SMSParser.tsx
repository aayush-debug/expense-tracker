"use client";

import React from "react";

import { useState } from "react";
import { Transaction } from "@/types";
import { Scan, Sparkles } from "lucide-react";

interface Props {
    onNewTransaction: (t: Transaction) => void;
}

export const SMSParser = ({ onNewTransaction }: Props) => {
    const [input, setInput] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);

    const simulateProcessing = () => {
        setIsProcessing(true);
        // Simulate API delay
        setTimeout(() => {
            // Regex logic (mocked here but would be in API)
            const amountMatch = input.match(/(?:Rs\.?|INR|₹)\s*(\d+(?:,\d+)*(?:\.\d{2})?)/i);
            const merchantMatch = input.match(/(?:at|to|from)\s+([A-Za-z0-9\s]+?)(?:\s+on|\.|$)/i);

            const amount = amountMatch ? parseFloat(amountMatch[1].replace(/,/g, '')) : 0;
            const merchant = merchantMatch ? merchantMatch[1].trim() : "Unknown Merchant";
            const type = input.toLowerCase().includes("credited") ? "CREDIT" : "DEBIT";

            const newTx: Transaction = {
                id: Math.random().toString(36).substring(2, 9),
                amount,
                type,
                merchant,
                date: new Date().toISOString(),
                category: 'OTHER', // Classification logic would go here
                originalSMS: input
            };

            onNewTransaction(newTx);
            setInput("");
            setIsProcessing(false);
        }, 1500);
    };

    const fillDemoSMS = () => {
        setInput("Acct XX1234 Debited with INR 3,499.00 on 22-Jan-24 at NETFLIX.com. Avl Bal INR 12,000.");
    };

    return (
        <div className="w-full px-6 py-8">
            <div className="border border-surface-highlight rounded-xl p-4 bg-black/50 backdrop-blur-md">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xs uppercase text-white flex items-center gap-2">
                        <Scan size={14} className="text-success" /> SMS Parser (Dev Mode)
                    </h3>
                    <button onClick={fillDemoSMS} className="text-[10px] text-zinc-500 hover:text-white transition-colors">
                        Auto-fill Sample
                    </button>
                </div>

                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Paste Bank SMS here to test parsing logic..."
                    className="w-full bg-surface-highlight/20 text-xs font-mono text-zinc-300 p-3 rounded-md border border-transparent focus:border-white/20 outline-none h-24 mb-4 resize-none"
                />

                <button
                    onClick={simulateProcessing}
                    disabled={!input || isProcessing}
                    className="w-full bg-white text-black h-10 rounded-md font-medium text-xs uppercase tracking-wider hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {isProcessing ? "Analyzing Patterns..." : <><Sparkles size={14} /> Process SMS</>}
                </button>

                <p className="mt-3 text-[10px] text-center text-zinc-600">
                    *In Production: This happens automatically in background via READ_SMS permission.
                </p>
            </div>
        </div>
    );
};
