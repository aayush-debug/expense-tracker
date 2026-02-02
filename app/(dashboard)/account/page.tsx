"use client";

import React from "react";
import { useSession, signOut } from "next-auth/react";
import { User, LogOut, Settings, Bell, Shield, Smartphone } from "lucide-react";
import { useSMS } from "@/components/features/SMSProvider";

export default function AccountPage() {
    const { data: session } = useSession();
    const { smsConnected, transactions } = useSMS();

    return (
        <div className="px-6 space-y-8 animate-in slide-in-from-right duration-300">
            <div className="flex flex-col items-center space-y-4 pt-4">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-zinc-700 to-zinc-900 flex items-center justify-center border-4 border-surface-highlight shadow-xl">
                    {session?.user?.image ? (
                        <img src={session.user.image} alt="Profile" className="w-full h-full rounded-full object-cover" />
                    ) : (
                        <User size={40} className="text-zinc-400" />
                    )}
                </div>
                <div className="text-center">
                    <h2 className="text-xl font-bold text-white">{session?.user?.name || "User"}</h2>
                    <p className="text-sm text-zinc-500">{session?.user?.email || "user@example.com"}</p>
                </div>
            </div>

            <div className="bg-surface-highlight/10 rounded-2xl border border-white/5 divide-y divide-white/5">
                <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-500">
                            <Smartphone size={16} />
                        </div>
                        <div className="text-sm">
                            <p className="text-white font-medium">SMS Sync</p>
                            <p className="text-xs text-zinc-500">{smsConnected ? "Active & Syncing" : "Disconnected"}</p>
                        </div>
                    </div>
                    <div className={`w-2 h-2 rounded-full ${smsConnected ? "bg-green-500 animate-pulse" : "bg-red-500"}`} />
                </div>
                <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-500">
                            <Settings size={16} />
                        </div>
                        <div className="text-sm">
                            <p className="text-white font-medium">Preferences</p>
                            <p className="text-xs text-zinc-500">Currency, Notifications</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="space-y-3">
                <button className="w-full flex items-center gap-3 p-4 rounded-xl bg-surface-highlight/5 hover:bg-surface-highlight/10 transition-colors text-zinc-300 hover:text-white">
                    <Bell size={18} />
                    <span className="text-sm font-medium">Notifications</span>
                </button>
                <button className="w-full flex items-center gap-3 p-4 rounded-xl bg-surface-highlight/5 hover:bg-surface-highlight/10 transition-colors text-zinc-300 hover:text-white">
                    <Shield size={18} />
                    <span className="text-sm font-medium">Privacy & Data</span>
                </button>
            </div>

            <button
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="w-full flex items-center justify-center gap-2 p-4 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors mt-8 font-medium text-sm"
            >
                <LogOut size={18} />
                Sign Out
            </button>

            <div className="text-center text-[10px] text-zinc-600 pb-8">
                Version 1.0.2 • Built by Finance Radical
            </div>
        </div>
    );
}
