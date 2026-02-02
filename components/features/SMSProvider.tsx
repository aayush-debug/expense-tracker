"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Transaction } from "@/types";

interface SMSContextType {
    transactions: Transaction[];
    balance: number;
    creditScore: number;
    smsConnected: boolean;
    addTransaction: (t: Transaction) => void;
    connectSMS: () => void;
    isLoading: boolean;
}

const SMSContext = createContext<SMSContextType | undefined>(undefined);

export function SMSProvider({ children }: { children: React.ReactNode }) {
    const [balance, setBalance] = useState(12450);
    const [creditScore, setCreditScore] = useState(720);
    const [transactions, setTransactions] = useState<Transaction[]>([
        { id: '1', amount: 399, type: 'DEBIT', merchant: 'Spotify', date: new Date().toISOString(), category: 'SUBSCRIPTION' },
        { id: '2', amount: 1200, type: 'DEBIT', merchant: 'Zomato', date: new Date(Date.now() - 86400000).toISOString(), category: 'FOOD' },
    ]);
    const [smsConnected, setSmsConnected] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const addTransaction = (t: Transaction) => {
        setTransactions(prev => [t, ...prev]);
        if (t.type === 'DEBIT') {
            setBalance(prev => prev - t.amount);
            setCreditScore(prev => Math.max(300, prev - 1));
        } else {
            setBalance(prev => prev + t.amount);
            setCreditScore(prev => Math.min(900, prev + 5));
        }
    };

    const connectSMS = () => {
        setIsLoading(true);
        setTimeout(() => {
            setSmsConnected(true);
            setIsLoading(false);
        }, 2000);
    };

    return (
        <SMSContext.Provider value={{ transactions, balance, creditScore, smsConnected, addTransaction, connectSMS, isLoading }}>
            {children}
        </SMSContext.Provider>
    );
}

export const useSMS = () => {
    const context = useContext(SMSContext);
    if (!context) {
        throw new Error("useSMS must be used within an SMSProvider");
    }
    return context;
};
