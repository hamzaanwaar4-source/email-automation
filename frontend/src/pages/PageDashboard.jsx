import React, { useState, useEffect } from 'react';
import {
    BarChart3, Mail, FileText, TrendingUp, ArrowUpRight, ArrowDownRight, Users, Zap, Target, DollarSign, Calendar, Download, RefreshCw, Activity, ChevronRight, PieChart as PieIcon, Layers, Globe
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie } from 'recharts';
import { useTheme } from '../theme';

export function PageDashboard({ dark, stats, activity }) {
    const t = useTheme(dark);
    const chartData = stats?.email?.history || [
        { name: 'Mon', value: 30 }, { name: 'Tue', value: 45 }, { name: 'Wed', value: 60 },
        { name: 'Thu', value: 55 }, { name: 'Fri', value: 80 }, { name: 'Sat', value: 70 }, { name: 'Sun', value: 90 }
    ];

    const displayActivity = (activity && activity.length > 0)
        ? activity.slice(0, 5).map(a => ({
            id: a.id,
            user: a.member_name,
            action: a.action,
            time: new Date(a.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            color: "from-blue-500 to-indigo-500"
        }))
        : [
            { id: 1, user: "Michael Torres", action: "launched AI campaign", time: "5m ago", color: "from-blue-500 to-indigo-500" },
            { id: 2, user: "Sarah Miller", action: "approved AI draft #902", time: "12m ago", color: "from-emerald-500 to-teal-500" },
            { id: 3, user: "AI Engine", action: "synced competitor data", time: "24m ago", color: "from-orange-500 to-amber-500" },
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
            <div className="flex flex-wrap items-center justify-between gap-6 p-2">
                <div>
                    <h1 className="text-3xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent hub-title">Executive Overview</h1>
                    <p className={`text-sm font-semibold tracking-wide ${t.muted} mt-1 uppercase mt-1 opacity-70`}>✦ Real-time business intelligence suite</p>
                </div>
                <div className="flex gap-3">
                    <button className={`px-5 py-2.5 glass-card rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-white/10 transition-all ${t.text}`}>
                        <Download size={14} /> Reports
                    </button>
                    <button className="px-6 py-2.5 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-600/20 font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:scale-[1.03] active:scale-[0.98] transition-all">
                        <RefreshCw size={14} /> Sync System
                    </button>
                </div>
            </div>

            {/* MASTER METRICS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { l: "Email Conversions", v: stats?.summary?.processed_emails || "1,290", tr: "+12.5%", ic: Mail, c: "from-blue-600 to-indigo-500", shadow: "shadow-blue-500/20" },
                    { l: "Content ROI", v: stats?.summary?.total_content || "48", tr: "+24.2%", ic: Layers, c: "from-emerald-500 to-teal-400", shadow: "shadow-emerald-500/20" },
                    { l: "Market Intelligence", v: stats?.summary?.total_competitors || "12", tr: "Active", ic: TrendingUp, c: "from-orange-500 to-amber-500", shadow: "shadow-orange-500/20" },
                    { l: "Global Reach", v: "84.2K", tr: "+5.1%", ic: Globe, c: "from-purple-600 to-violet-500", shadow: "shadow-purple-500/20" },
                ].map((s, i) => (
                    <div key={i} className="p-8 rounded-[40px] glass-card border relative overflow-hidden group hover:scale-[1.02] transition-all">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.c} flex items-center justify-center text-white mb-6 shadow-2xl ${s.shadow} group-hover:rotate-6 transition-transform`}>
                            <s.ic size={26} />
                        </div>
                        <div>
                            <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${t.muted} mb-2`}>{s.l}</p>
                            <h3 className="text-3xl font-black">{s.v}</h3>
                            <div className="mt-4 flex items-center gap-2">
                                <span className={`text-[10px] font-black px-2.5 py-1 rounded-full ${i === 2 ? 'bg-orange-500/10 text-orange-500' : 'bg-emerald-500/10 text-emerald-500'}`}>
                                    {s.tr}
                                </span>
                                <span className={`text-[10px] font-bold ${t.muted}`}>vs last interval</span>
                            </div>
                        </div>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full pointer-events-none" />
                    </div>
                ))}
            </div>

            {/* PERFORMANCE HUB */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className={`lg:col-span-2 glass-card border rounded-[40px] p-10 relative overflow-hidden`}>
                    <div className="flex flex-wrap items-center justify-between mb-10 gap-4">
                        <div>
                            <h3 className="text-2xl font-black">Performance Analytics</h3>
                            <p className={`text-sm font-semibold ${t.muted}`}>Growth trends across all channels</p>
                        </div>
                        <div className="flex p-1 bg-black/10 rounded-xl">
                            {['7D', '30D', '90D'].map(d => (
                                <button key={d} className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all ${d === '7D' ? 'bg-blue-600 text-white shadow-lg' : `${t.muted}`}`}>{d}</button>
                            ))}
                        </div>
                    </div>
                    <div className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="hubGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: dark ? "#94A3B8" : "#64748B", fontSize: 11, fontWeight: '800' }} dy={15} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: dark ? "#94A3B8" : "#64748B", fontSize: 11, fontWeight: '800' }} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: dark ? "rgba(19, 21, 37, 0.9)" : "#FFF",
                                        borderColor: "rgba(255,255,255,0.1)",
                                        borderRadius: '24px',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(255,255,255,0.05)',
                                        padding: '12px 20px'
                                    }}
                                    itemStyle={{ fontWeight: '900', fontSize: '12px' }}
                                />
                                <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={5} fillOpacity={1} fill="url(#hubGradient)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
                </div>

                <div className="space-y-8">
                    {/* LIVE AUDIT */}
                    <div className="glass-card border rounded-[40px] p-8">
                        <h3 className="text-xl font-black mb-8 flex items-center gap-2">
                            <Activity className="text-blue-500" size={20} /> Real-time Audit
                        </h3>
                        <div className="space-y-8">
                            {displayActivity.map(a => (
                                <div key={a.id} className="flex gap-5 relative group cursor-pointer">
                                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${a.color} flex-shrink-0 flex items-center justify-center text-white shadow-xl group-hover:scale-110 transition-transform`}>
                                        <Zap size={20} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start mb-1">
                                            <p className="text-sm font-black truncate">{a.user}</p>
                                            <span className="text-[10px] font-black text-blue-500/50 uppercase tracking-tighter">{a.time}</span>
                                        </div>
                                        <p className={`text-xs font-semibold ${t.muted} leading-relaxed`}>{a.action}</p>
                                    </div>
                                    <ChevronRight size={16} className={`${t.muted} mt-1 opacity-0 group-hover:opacity-100 transition-opacity`} />
                                </div>
                            ))}
                        </div>
                        <button className={`w-full py-4 mt-8 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] bg-white/5 hover:bg-white/10 ${t.text} transition-all border border-white/5`}>
                            Access Full Logs
                        </button>
                    </div>

                    {/* KPI HUB */}
                    <div className="p-8 rounded-[40px] bg-gradient-to-br from-orange-500 to-amber-600 relative overflow-hidden group shadow-2xl shadow-orange-500/20">
                        <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-xl">
                                    <Target size={28} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase text-white/60 tracking-widest mb-1">Priority KPI</p>
                                    <h4 className="text-xl font-black text-white">System Growth 2k</h4>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <div className="flex justify-between items-end">
                                    <span className="text-4xl font-black text-white">65%</span>
                                    <span className="text-xs font-black text-white/80 uppercase tracking-widest">In Progress</span>
                                </div>
                                <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                                    <div className="h-full bg-white rounded-full w-[65%] shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
                                </div>
                            </div>
                        </div>
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
                    </div>
                </div>
            </div>
        </div>
    );
}
