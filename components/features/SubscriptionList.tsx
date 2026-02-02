"use client";

import { Calendar, XCircle } from "lucide-react";

const subs = [
    { name: "Netflix Premium", amount: 649, due: "2d", status: "Active" },
    { name: "Spotify Duo", amount: 149, due: "12d", status: "Active" },
    { name: "Amazon Prime", amount: 1499, due: "25d", status: "Active" }
];

export const SubscriptionList = () => {
    return (
        <div className="w-full px-6">
            <div className="flex justify-between items-end mb-4">
                <h2 className="text-sm uppercase tracking-widest text-secondary">Recurrings</h2>
                <div className="text-[10px] text-zinc-500">₹2,297 / mo</div>
            </div>

            <div className="space-y-3">
                {subs.map((sub) => (
                    <div key={sub.name} className="flex items-center justify-between border-b border-surface-highlight py-2 last:border-0">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-surface-highlight flex items-center justify-center text-zinc-400">
                                <span className="text-xs font-bold">{sub.name[0]}</span>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-white">{sub.name}</p>
                                <p className="text-[10px] text-zinc-500 flex items-center gap-1">
                                    <Calendar size={10} /> Due in {sub.due}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <p className="font-mono text-sm text-white">₹{sub.amount}</p>
                            <button className="text-zinc-600 hover:text-danger transition-colors">
                                <XCircle size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
