import React, { useState } from 'react';
import {
    TrendingUp, Award, DollarSign, AlertCircle, ThumbsUp, Globe, RotateCcw,
    Search, ExternalLink, ChevronRight, BarChart3, Zap, Activity, Filter, RefreshCw, Layers, ShieldCheck
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, Legend, Cell } from 'recharts';
import { useTheme } from '../theme';

const FEATURES = [
    { f: 'AI Automation', us: 95, tech: 88, innov: 92 },
    { f: 'Analytics', us: 92, tech: 85, innov: 88 },
    { f: 'Integration', us: 88, tech: 92, innov: 85 },
    { f: 'Support', us: 94, tech: 82, innov: 90 },
    { f: 'UI/UX', us: 96, tech: 90, innov: 87 },
];

export function PageCompetitor({ dark, competitors, stats, onAnalyze }) {
    const t = useTheme(dark);
    const [url, setUrl] = useState("");

    const chartData = (competitors && competitors.length > 0)
        ? competitors.map(c => ({
            name: c.name,
            avg: c.avg_price,
            min: c.min_price,
        }))
        : [
            { name: 'SaaS Pro', avg: 142, min: 129 },
            { name: 'TechHub', avg: 139, min: 132 },
            { name: 'InnoCorp', avg: 145, min: 128 },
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
                .hub-btn-orange {
                    background: linear-gradient(135deg, #f97316, #f59e0b);
                    box-shadow: 0 4px 15px rgba(249,115,22,.3);
                }
            `}</style>

            {/* HEADER HUB */}
            <div className={`p-8 rounded-[40px] glass-card border flex flex-wrap items-center justify-between gap-8`}>
                <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-[24px] bg-gradient-to-br from-orange-600 to-amber-500 flex items-center justify-center text-3xl shadow-xl shadow-orange-500/20">
                        📈
                    </div>
                    <div>
                        <h1 className="text-3xl font-black bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent hub-title">Market Intelligence</h1>
                        <p className={`text-xs font-black uppercase tracking-[0.2em] ${t.muted} mt-1 opacity-70`}>✦ Nexus Competitive Surveillance</p>
                    </div>
                </div>

                <div className="flex glass-card border rounded-[28px] p-2 w-full md:w-[480px] shadow-inner">
                    <input
                        value={url}
                        onChange={e => setUrl(e.target.value)}
                        placeholder="Link competitor URL to Nexus Engine..."
                        className={`bg-transparent px-6 py-3 text-sm font-black focus:outline-none flex-1 placeholder:text-gray-500 tracking-wide ${t.text}`}
                    />
                    <button
                        onClick={() => { if (url) onAnalyze(url); setUrl(""); }}
                        className="px-8 py-3.5 hub-btn-orange text-white rounded-[20px] font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:scale-[1.03] transition-all"
                    >
                        <Zap size={16} /> INTERROGATE
                    </button>
                </div>
            </div>

            {/* QUICK STATS */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
                {[
                    { l: "Market Dominance", v: "24.8%", ic: Award, c: "from-blue-600 to-indigo-500" },
                    { l: "Ecosystem Avg", v: `$${Math.round(competitors?.reduce((acc, c) => acc + c.avg_price, 0) / (competitors?.length || 1)) || 142}`, ic: DollarSign, c: "from-emerald-500 to-teal-400" },
                    { l: "Active Nexus", v: competitors?.length || 3, ic: Globe, c: "from-orange-500 to-amber-400" },
                    { l: "Risk Alerts", v: "4", ic: AlertCircle, c: "from-rose-500 to-pink-500" },
                    { l: "Consumer Trust", v: "88/100", ic: ThumbsUp, c: "from-purple-600 to-violet-500" },
                ].map((s, i) => (
                    <div key={i} className="glass-card border rounded-[32px] p-6 group hover:scale-[1.05] transition-all relative overflow-hidden">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.c} flex items-center justify-center text-white mb-4 shadow-xl group-hover:rotate-6 transition-transform`}>
                            <s.ic size={22} />
                        </div>
                        <p className={`text-[9px] font-black uppercase tracking-[0.15em] ${t.muted}`}>{s.l}</p>
                        <p className={`text-2xl font-black mt-2 tracking-tight ${t.text}`}>{s.v}</p>
                        <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-white/5 rounded-full blur-xl" />
                    </div>
                ))}
            </div>

            {/* ANALYTICS GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className={`glass-card border rounded-[40px] p-10 shadow-2xl relative overflow-hidden group`}>
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h3 className="text-2xl font-black">Pricing Landscape</h3>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500 mt-1">Global Relative Indexing</p>
                        </div>
                        <button className={`p-3.5 rounded-2xl glass-card border border-white/5 hover:bg-white/5 ${t.text} transition-all active:rotate-180 duration-500`}>
                            <RotateCcw size={18} />
                        </button>
                    </div>
                    <div className="h-[340px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="8 8" vertical={false} stroke={dark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)"} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: dark ? "#94A3B8" : "#64748B", fontSize: 11, fontWeight: '800' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: dark ? "#94A3B8" : "#64748B", fontSize: 11, fontWeight: '800' }} />
                                <Tooltip
                                    cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }}
                                    contentStyle={{
                                        backgroundColor: dark ? "rgba(19, 21, 37, 0.9)" : "#FFF",
                                        borderColor: "rgba(255,255,255,0.1)",
                                        borderRadius: '24px',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(255,255,255,0.05)',
                                        padding: '12px 20px',
                                        boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                                    }}
                                />
                                <Bar dataKey="avg" fill="#3b82f6" radius={[12, 12, 0, 0]} name="Average Position">
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fillOpacity={0.8} />
                                    ))}
                                </Bar>
                                <Bar dataKey="min" fill="#10b981" radius={[12, 12, 0, 0]} name="Floor Threshold" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className={`glass-card border rounded-[40px] p-10 shadow-2xl relative overflow-hidden`}>
                    <div className="mb-10 text-center">
                        <h3 className="text-2xl font-black">Strategic Vectors</h3>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-purple-500 mt-1">Multi-Attribute Differential</p>
                    </div>
                    <div className="h-[340px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart data={FEATURES}>
                                <PolarGrid stroke={dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"} />
                                <PolarAngleAxis dataKey="f" tick={{ fill: dark ? "#94A3B8" : "#64748B", fontSize: 10, fontWeight: '900' }} />
                                <Radar
                                    name="Our Core"
                                    dataKey="us"
                                    stroke="#3b82f6"
                                    strokeWidth={4}
                                    fill="#3b82f6"
                                    fillOpacity={0.3}
                                />
                                <Radar
                                    name="Median"
                                    dataKey="tech"
                                    stroke="#ec4899"
                                    strokeWidth={2}
                                    fill="#ec4899"
                                    fillOpacity={0.1}
                                />
                                <Tooltip />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* TRACKED LIST */}
            <div className={`glass-card border rounded-[40px] overflow-hidden shadow-2xl`}>
                <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                    <div className="flex items-center gap-3">
                        <ShieldCheck className="text-emerald-500" size={24} />
                        <h3 className="text-2xl font-black">Surveillance Roster</h3>
                    </div>
                    <button className="text-[10px] font-black tracking-widest text-blue-500 hover:text-blue-400 flex items-center gap-2 uppercase transition-all">
                        Full Data Export <ChevronRight size={16} />
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b border-white/5">
                            <tr>
                                <th className="p-8 text-[10px] font-black uppercase tracking-widest opacity-40">ENTITY IDENTIFIER</th>
                                <th className="p-8 text-[10px] font-black uppercase tracking-widest opacity-40">NETWORK STATUS</th>
                                <th className="p-8 text-[10px] font-black uppercase tracking-widest opacity-40">CATALOG DELTA</th>
                                <th className="p-8 text-[10px] font-black uppercase tracking-widest opacity-40">AVERAGE ROI</th>
                                <th className="p-8 text-[10px] font-black uppercase tracking-widest opacity-40">LAST SYNC</th>
                                <th className="p-8"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {(!competitors || competitors.length === 0) && (
                                <tr>
                                    <td colSpan="6" className="p-20 text-center">
                                        <div className="flex flex-col items-center gap-4 opacity-30">
                                            <Activity size={48} className="animate-pulse" />
                                            <p className="text-sm font-black uppercase tracking-widest">No Active Entities Detected</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                            {competitors?.map(c => (
                                <tr key={c.id} className="hover:bg-white/[0.02] transition-colors group">
                                    <td className="p-8">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-blue-500/10 border border-blue-500/20 flex items-center justify-center font-black text-blue-500 shadow-inner group-hover:scale-110 transition-transform">
                                                {c.name[0]}
                                            </div>
                                            <span className="font-black text-lg group-hover:text-blue-400 transition-colors">{c.name}</span>
                                        </div>
                                    </td>
                                    <td className="p-8">
                                        <span className="px-4 py-1.5 bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase rounded-full border border-emerald-500/20 tracking-tighter shadow-sm shadow-emerald-500/10">
                                            • OPERATIONAL
                                        </span>
                                    </td>
                                    <td className="p-8">
                                        <div className="flex items-center gap-2">
                                            <Layers size={14} className="text-gray-500" />
                                            <span className="text-xs font-black tracking-widest">{c.products?.length || '0'} OBJECTS</span>
                                        </div>
                                    </td>
                                    <td className="p-8">
                                        <span className="text-lg font-black text-emerald-500 tracking-tight">${c.avg_price}</span>
                                    </td>
                                    <td className="p-8">
                                        <p className="text-[11px] font-black tracking-tight opacity-60 uppercase">{c.last_scraped ? new Date(c.last_scraped).toLocaleDateString() : 'SYNC PENDING'}</p>
                                        <p className="text-[9px] font-bold text-blue-500/60 mt-0.5">EST: {c.last_scraped ? new Date(c.last_scraped).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}</p>
                                    </td>
                                    <td className="p-8 text-right">
                                        <button className="p-4 rounded-2xl glass-card border border-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all shadow-inner">
                                            <ExternalLink size={20} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
