import React, { useState } from 'react';
import {
    LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, BarChart, Bar, Cell
} from 'recharts';
import { Activity, Zap, TrendingUp, Users, ArrowUpRight, ArrowDownRight, RefreshCw, Filter, Calendar, BarChart3, PieChart, Layers } from 'lucide-react';
import { useTheme } from '../theme';

export function PageAnalytics({ dark, stats }) {
    const t = useTheme(dark);
    const [timeframe, setTimeframe] = useState('7D');

    const chartData = stats?.email?.history || [
        { name: 'Mon', value: 400 }, { name: 'Tue', value: 300 }, { name: 'Wed', value: 600 },
        { name: 'Thu', value: 800 }, { name: 'Fri', value: 500 }, { name: 'Sat', value: 900 }, { name: 'Sun', value: 1000 },
    ];

    const distributionData = [
        { name: 'Social Nexus', value: 35, color: '#3b82f6' },
        { name: 'Email Pulse', value: 25, color: '#8b5cf6' },
        { name: 'Deep Logic', value: 40, color: '#10b981' }
    ];

    const cards = [
        { label: "Engagement Pulse", v: "84.2%", diff: "+12.5%", up: true, ic: Zap, c: "from-blue-600 to-indigo-500" },
        { label: "Equity ROI", v: "$142.4K", diff: "+8.4%", up: true, ic: TrendingUp, c: "from-emerald-500 to-teal-400" },
        { label: "Active Synapse", v: "1,240", diff: "-2.1%", up: false, ic: Users, c: "from-orange-500 to-amber-500" },
        { label: "Engine Velocity", v: "92%", diff: "+5.3%", up: true, ic: Activity, c: "from-purple-600 to-violet-500" },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <style>{`
                .glass-card { 
                    background: ${dark ? 'rgba(19, 21, 37, 0.7)' : 'rgba(255, 255, 255, 0.8)'};
                    backdrop-filter: blur(12px);
                    border: 1px solid ${dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'};
                }
                .hub-title { font-family: 'DM Sans', sans-serif; }
            `}</style>

            {/* HEADER HUB */}
            <div className={`p-8 rounded-[40px] glass-card border flex flex-wrap items-center justify-between gap-8 shadow-2xl overflow-hidden relative`}>
                <div className="flex items-center gap-6 relative z-10">
                    <div className="w-16 h-16 rounded-[24px] bg-gradient-to-br from-indigo-600 to-purple-500 flex items-center justify-center text-3xl shadow-xl shadow-indigo-500/20">
                        📊
                    </div>
                    <div>
                        <h1 className="text-3xl font-black bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent hub-title">Advanced Analytics</h1>
                        <p className={`text-xs font-black uppercase tracking-[0.22em] ${t.muted} mt-1 opacity-70`}>✦ Business Ecosystem Surveillance</p>
                    </div>
                </div>

                <div className="flex gap-3 relative z-10">
                    <div className="flex p-1.5 glass-card border rounded-2xl shadow-inner">
                        {['7D', '30D', '90D', '1Y'].map(d => (
                            <button
                                key={d}
                                onClick={() => setTimeframe(d)}
                                className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${timeframe === d ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : `${t.muted} hover:text-white hover:bg-white/5`}`}
                            >
                                {d}
                            </button>
                        ))}
                    </div>
                    <button className="px-6 py-2.5 bg-white/5 border border-white/5 rounded-2xl text-white font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-white/10 transition-all">
                        <RefreshCw size={14} /> Sync
                    </button>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
            </div>

            {/* QUICK STATS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((c, i) => (
                    <div key={i} className={`p-8 rounded-[40px] glass-card border relative overflow-hidden group hover:scale-[1.02] transition-all`}>
                        <div className="flex items-start justify-between mb-6">
                            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${c.c} flex items-center justify-center text-white shadow-xl group-hover:rotate-6 transition-transform`}>
                                <c.ic size={22} />
                            </div>
                            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black tracking-tighter ${c.up ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'}`}>
                                {c.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                                {c.diff}
                            </div>
                        </div>
                        <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${t.muted} mb-2`}>{c.label}</p>
                        <p className="text-3xl font-black tracking-tighter">{c.v}</p>
                        <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-white/5 to-transparent rounded-tl-full pointer-events-none" />
                    </div>
                ))}
            </div>

            {/* ANALYTICS GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* PRIMARY CHART */}
                <div className={`lg:col-span-8 glass-card border rounded-[48px] p-10 shadow-2xl relative overflow-hidden`}>
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h3 className="text-2xl font-black">Performance Trajectory</h3>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500 mt-1">Holistic Yield Index</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-blue-500" /> <span className="text-[9px] font-black uppercase tracking-widest opacity-40">Direct</span></div>
                            <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> <span className="text-[9px] font-black uppercase tracking-widest opacity-40">Assisted</span></div>
                        </div>
                    </div>
                    <div className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="analyticsGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="10 10" vertical={false} stroke={dark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)"} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: dark ? "#94A3B8" : "#64748B", fontSize: 11, fontWeight: '900' }} dy={15} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: dark ? "#94A3B8" : "#64748B", fontSize: 11, fontWeight: '900' }} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: dark ? "rgba(19, 21, 37, 0.95)" : "#FFF",
                                        borderColor: "rgba(255,255,255,0.1)",
                                        borderRadius: '32px',
                                        backdropFilter: 'blur(15px)',
                                        border: '1px solid rgba(255,255,255,0.05)',
                                        padding: '16px 24px',
                                        boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
                                    }}
                                />
                                <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={5} fillOpacity={1} fill="url(#analyticsGradient)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* DISTRIBUTION CHART */}
                <div className={`lg:col-span-4 glass-card border rounded-[48px] p-10 shadow-2xl relative overflow-hidden`}>
                    <div className="mb-12">
                        <h3 className="text-2xl font-black">Core Distribution</h3>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500 mt-1">Equity Attribution</p>
                    </div>
                    <div className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={distributionData} layout="vertical" margin={{ left: -20, right: 20 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: dark ? "#94A3B8" : "#64748B", fontSize: 10, fontWeight: '900' }} />
                                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                                <Bar dataKey="value" radius={[0, 20, 20, 0]} barSize={45}>
                                    {distributionData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-8 space-y-4">
                        {distributionData.map(d => (
                            <div key={d.name} className="flex justify-between items-center p-4 glass-card border border-white/5 rounded-[22px] group hover:border-blue-500/30 transition-all">
                                <div className="flex items-center gap-3">
                                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                                    <span className="text-[11px] font-black uppercase tracking-widest">{d.name}</span>
                                </div>
                                <span className="text-sm font-black text-blue-500">{d.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
