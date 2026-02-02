"use client";

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { day: 'Mon', amount: 120 },
    { day: 'Tue', amount: 450 },
    { day: 'Wed', amount: 200 },
    { day: 'Thu', amount: 900 },
    { day: 'Fri', amount: 150 },
    { day: 'Sat', amount: 2000 },
    { day: 'Sun', amount: 800 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-black border border-white/20 p-2 rounded shadow-xl">
                <p className="text-[10px] text-zinc-400 uppercase tracking-wider">{label}</p>
                <p className="text-sm font-mono font-bold text-white">₹{payload[0].value}</p>
            </div>
        );
    }
    return null;
};

export const SpendingChart = () => {
    return (
        <div className="w-full h-64 px-2">
            <div className="flex justify-between items-center mb-4 px-4">
                <h2 className="text-sm uppercase tracking-widest text-secondary">Weekly Flow</h2>
                <span className="text-[10px] text-success bg-success/10 px-2 py-0.5 rounded border border-success/20">
                    +12% vs last week
                </span>
            </div>

            <ResponsiveContainer width="100%" height="80%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#FFFFFF" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#FFFFFF" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <XAxis
                        dataKey="day"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#525252', fontSize: 10, fontFamily: 'monospace' }}
                        dy={10}
                    />
                    <YAxis hide />
                    <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#333', strokeWidth: 1, strokeDasharray: '4 4' }} />
                    <Area
                        type="monotone"
                        dataKey="amount"
                        stroke="#FFFFFF"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorAmount)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};
