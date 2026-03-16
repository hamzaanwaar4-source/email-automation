import React, { useState } from 'react';
import {
    Target, Flag, CheckCircle2, Circle, ArrowRight, Zap, TrendingUp, BarChart, Plus, RefreshCw, Trophy, Activity, ChevronRight, Award
} from 'lucide-react';
import { useTheme } from '../theme';

export function PageGoals({ dark, stats }) {
    const t = useTheme(dark);
    const [activeFilter, setActiveFilter] = useState('ACTIVE');

    const goals = [
        { id: 1, title: "Nexus Inbox Zero", target: "50 Audits", current: stats?.summary?.processed_emails || 12, progress: 85, status: "ACTIVE", icon: Zap, color: "from-blue-600 to-indigo-500", shadow: "shadow-blue-500/20" },
        { id: 2, title: "Creative Velocity", target: "30 Pieces", current: stats?.summary?.total_content || 18, progress: ((stats?.summary?.total_content || 18) / 30 * 100).toFixed(0), status: "ACTIVE", icon: TrendingUp, color: "from-emerald-500 to-teal-400", shadow: "shadow-emerald-500/20" },
        { id: 3, title: "Market Surveillance", target: "10 Targets", current: stats?.summary?.total_competitors || 4, progress: ((stats?.summary?.total_competitors || 4) / 10 * 100).toFixed(0), status: "COMPLETED", icon: BarChart, color: "from-purple-600 to-violet-500", shadow: "shadow-purple-500/20" },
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
                .hub-btn-purple {
                    background: linear-gradient(135deg, #8b5cf6, #6d28d9);
                    box-shadow: 0 4px 15px rgba(139,92,246,.3);
                }
            `}</style>

            {/* HEADER HUB */}
            <div className={`p-8 rounded-[40px] glass-card border flex flex-wrap items-center justify-between gap-8 shadow-2xl overflow-hidden relative`}>
                <div className="flex items-center gap-6 relative z-10">
                    <div className="w-16 h-16 rounded-[24px] bg-gradient-to-br from-violet-600 to-purple-500 flex items-center justify-center text-3xl shadow-xl shadow-purple-500/20">
                        🎯
                    </div>
                    <div>
                        <h1 className="text-3xl font-black bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent hub-title">Goals & KPIs</h1>
                        <p className={`text-xs font-black uppercase tracking-[0.22em] ${t.muted} mt-1 opacity-70`}>✦ Strategic Objective tracking</p>
                    </div>
                </div>

                <div className="flex gap-3 relative z-10">
                    <button className="px-8 py-3.5 hub-btn-purple text-white rounded-[22px] font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:scale-[1.03] active:scale-[0.95] transition-all">
                        <Plus size={18} /> Initialize Objective
                    </button>
                    <button className={`p-3.5 rounded-2xl glass-card border flex items-center justify-center hover:bg-white/5 transition-all`}>
                        <RefreshCw size={20} className={t.muted} />
                    </button>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
            </div>

            {/* GOALS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {goals.map(g => (
                    <div key={g.id} className="p-8 rounded-[48px] glass-card border relative overflow-hidden group hover:scale-[1.03] transition-all flex flex-col items-center text-center">
                        <div className="flex items-center justify-between w-full mb-10">
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${g.color} flex items-center justify-center text-white shadow-xl ${g.shadow} group-hover:rotate-6 transition-transform`}>
                                <g.icon size={28} />
                            </div>
                            <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border ${g.status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-blue-500/10 text-blue-500 border-blue-500/20 shadow-inner'}`}>
                                {g.status}
                            </span>
                        </div>

                        <h3 className="text-2xl font-black mb-4 tracking-tight">{g.title}</h3>

                        <div className="flex items-baseline gap-2 mb-10">
                            <span className="text-4xl font-black tracking-tighter">{g.current}</span>
                            <span className={`text-sm font-black uppercase tracking-widest ${t.muted}`}>/ {g.target}</span>
                        </div>

                        <div className="w-full space-y-4">
                            <div className="w-full h-3 bg-black/10 rounded-full overflow-hidden">
                                <div
                                    className={`h-full bg-gradient-to-r ${g.color} shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all duration-1000`}
                                    style={{ width: `${Math.min(g.progress, 100)}%` }}
                                />
                            </div>
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.15em]">
                                <span className={t.muted}>{g.progress}% Synced</span>
                                <span className="text-blue-500">Delta: {Math.max(0, parseInt(g.target) - g.current)} Units</span>
                            </div>
                        </div>

                        <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-white/5 to-transparent rounded-tl-full pointer-events-none" />
                    </div>
                ))}
            </div>

            {/* ACCOMPLISHMENTS ACADEMY */}
            <div className={`glass-card border rounded-[48px] overflow-hidden shadow-2xl`}>
                <div className="p-10 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-xl">
                            <Trophy size={22} />
                        </div>
                        <h3 className="text-2xl font-black">Strategic Accomplishments</h3>
                    </div>
                    <button className="text-[10px] font-black tracking-widest text-indigo-500 hover:text-indigo-400 flex items-center gap-2 uppercase transition-all">
                        Archive Nexus <ChevronRight size={16} />
                    </button>
                </div>

                <div className="divide-y divide-white/5">
                    {[
                        { t: "Content Velocity Milestone", d: "Successfully generated 25 high-converting creative assets within the 7D cycle.", time: "2H AGO", ic: Award, c: "text-emerald-500" },
                        { t: "Inbox Efficiency Alpha", d: "Maintained average response time under 12 minutes across all business sectors.", time: "YESTERDAY", ic: Zap, c: "text-blue-500" },
                        { t: "Nexus Surveillance Link", d: "Deep integrated 5 high-tier competitive profiles into the intelligence matrix.", time: "3D AGO", ic: Activity, c: "text-purple-500" },
                    ].map((a, i) => (
                        <div key={i} className={`p-10 flex items-center gap-8 ${t.hover} transition-all cursor-pointer group`}>
                            <div className="w-16 h-16 rounded-[24px] bg-white/5 border border-white/5 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-all shadow-inner">
                                <a.ic className={a.c} size={24} />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-1">
                                    <p className="font-black text-lg tracking-tight group-hover:text-blue-400 transition-colors uppercase">{a.t}</p>
                                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-500 text-[8px] font-black">VERIFIED</span>
                                </div>
                                <p className={`text-sm font-semibold opacity-60 leading-relaxed max-w-2xl`}>{a.d}</p>
                            </div>
                            <div className="text-right">
                                <p className={`text-[10px] font-black tracking-[0.2em] opacity-30`}>{a.time}</p>
                                <button className="mt-2 p-2 rounded-xl text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"><ArrowRight size={18} /></button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
