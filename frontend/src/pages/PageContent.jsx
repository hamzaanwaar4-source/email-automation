import React, { useState } from 'react';
import {
    FileText, Send, Sparkles, Image as ImageIcon, Video, Layout, BarChart, Settings,
    Plus, Search, Filter, Trash2, Edit, Copy, ChevronRight, Zap, RefreshCw, Layers, Globe, MousePointer2, Target
} from 'lucide-react';
import { useTheme } from '../theme';

export function PageContent({ dark, content, onGenerate, generating }) {
    const t = useTheme(dark);
    const [topic, setTopic] = useState("");
    const [type, setType] = useState("SOCIAL");

    const filtered = content || [];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <style>{`
                .glass-card { 
                    background: ${dark ? 'rgba(19, 21, 37, 0.7)' : 'rgba(255, 255, 255, 0.8)'};
                    backdrop-filter: blur(12px);
                    border: 1px solid ${dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'};
                }
                .hub-title { font-family: 'DM Sans', sans-serif; }
                .hub-btn-blue {
                    background: linear-gradient(135deg, #3b82f6, #06b6d4);
                    box-shadow: 0 4px 15px rgba(59,130,246,.3);
                }
                .hub-btn-emerald {
                    background: linear-gradient(135deg, #10b981, #059669);
                    box-shadow: 0 4px 15px rgba(16,185,129,.3);
                }
            `}</style>

            {/* HEADER HUB */}
            <div className={`p-8 rounded-[40px] glass-card border flex flex-wrap items-center justify-between gap-6`}>
                <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-[24px] bg-gradient-to-br from-indigo-600 to-blue-500 flex items-center justify-center text-3xl shadow-xl shadow-indigo-500/20">
                        ✨
                    </div>
                    <div>
                        <h1 className="text-3xl font-black bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent hub-title">Content Studio</h1>
                        <p className={`text-xs font-black uppercase tracking-[0.2em] ${t.muted} mt-1 opacity-70`}>✦ AI-Driven Creative Intelligence</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button className="px-8 py-3.5 hub-btn-emerald text-white rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:scale-[1.03] transition-all">
                        <Plus size={16} /> New Creative Task
                    </button>
                    <button className={`p-3.5 rounded-2xl glass-card border flex items-center justify-center hover:bg-white/5 transition-all`}>
                        <Settings size={20} className={t.muted} />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* STUDIO CONTROLS */}
                <div className="lg:col-span-4 space-y-8">
                    <div className="glass-card border rounded-[40px] p-8 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-16 -mt-16 group-hover:bg-blue-500/10 transition-colors" />
                        <h3 className="text-xl font-black mb-8 flex items-center gap-2">
                            <Sparkles className="text-blue-500" size={20} /> Creative Wizard
                        </h3>

                        <div className="space-y-8">
                            <div>
                                <label className={`block text-[10px] font-black uppercase tracking-[0.2em] text-blue-500 mb-3`}>Strategy & Topic</label>
                                <textarea
                                    value={topic}
                                    onChange={e => setTopic(e.target.value)}
                                    placeholder="e.g. Revolutionizing SaaS growth through autonomous AI agents..."
                                    className={`w-full px-6 py-5 rounded-3xl border focus:border-blue-500 outline-none min-h-[160px] text-sm font-medium resize-none leading-relaxed transition-all ${t.input} bg-black/5`}
                                />
                            </div>

                            <div>
                                <label className={`block text-[10px] font-black uppercase tracking-[0.2em] text-blue-500 mb-3`}>Format Ecosystem</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { id: "SOCIAL", l: "Social Pulse", ic: MousePointer2 },
                                        { id: "BLOG", l: "Deep Logic", ic: FileText },
                                        { id: "AD_COPY", l: "High Conv", ic: Zap },
                                        { id: "LEAD_GEN", l: "Sales Hook", ic: Target }
                                    ].map(c => (
                                        <button
                                            key={c.id}
                                            onClick={() => setType(c.id)}
                                            className={`px-4 py-4 rounded-[22px] border text-[10px] font-black uppercase tracking-widest transition-all flex flex-col items-center gap-2 ${type === c.id ? "bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-600/20" : `glass-card border-white/5 ${t.muted} hover:bg-white/5`}`}
                                        >
                                            <c.ic size={18} />
                                            {c.l}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={() => { onGenerate(topic, type); setTopic(""); }}
                                disabled={generating || !topic}
                                className="w-full py-5 hub-btn-blue text-white rounded-[24px] font-black shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-3 uppercase tracking-widest text-sm"
                            >
                                {generating ? <RefreshCw className="animate-spin" size={20} /> : <Zap size={20} />}
                                {generating ? "Synthesizing..." : "Initialize Engine"}
                            </button>
                        </div>
                    </div>

                    {/* USAGE METRICS */}
                    <div className="glass-card border rounded-[40px] p-8">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-black">Quota usage</h3>
                            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-500">PRO PLAN</span>
                        </div>
                        <div className="space-y-6">
                            <div className="flex justify-between items-end">
                                <span className={`text-[10px] font-black uppercase tracking-widest ${t.muted}`}>Generations</span>
                                <span className="text-xl font-black text-blue-500">842 <span className={`text-xs opacity-40 ${t.text}`}>/ 1000</span></span>
                            </div>
                            <div className="w-full h-3 bg-black/10 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full w-[84%] shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all duration-1000" />
                            </div>
                            <p className={`text-[10px] font-bold ${t.muted} italic`}>* Resetting in 12 days</p>
                        </div>
                    </div>
                </div>

                {/* CONTENT REPOSITORY */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="flex p-2 glass-card border rounded-[30px] items-center gap-3 shadow-inner">
                        <div className="pl-6 text-blue-500/50"><Search size={22} /></div>
                        <input
                            placeholder="Nexus search through creative archive..."
                            className={`flex-1 bg-transparent py-5 text-sm font-black tracking-wide focus:outline-none placeholder:text-gray-500 ${t.text}`}
                        />
                        <button className={`p-4 rounded-2xl glass-card border border-white/5 hover:bg-white/5 ${t.muted} mr-2 transition-all`}>
                            <Filter size={20} />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {filtered.length === 0 ? (
                            <div className="col-span-2 py-40 text-center glass-card border rounded-[40px] opacity-40">
                                <Layers size={80} className="mx-auto mb-6 text-gray-500" />
                                <h3 className="text-2xl font-black">Archive Empty</h3>
                                <p className="text-sm font-bold uppercase tracking-widest mt-2 uppercase">Begin your first creative task above</p>
                            </div>
                        ) : (
                            filtered.map(c => (
                                <div key={c.id} className="glass-card border rounded-[40px] p-10 hover:border-blue-500/40 transition-all group relative overflow-hidden">
                                    <div className="flex items-start justify-between mb-8">
                                        <div className={`w-16 h-16 rounded-[22px] flex items-center justify-center text-white shadow-xl bg-gradient-to-br ${c.type === 'BLOG' ? 'from-indigo-600 to-blue-500' : 'from-purple-600 to-pink-500'} group-hover:rotate-6 transition-transform`}>
                                            <Layers size={26} />
                                        </div>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                                            <button className={`p-3 rounded-xl glass-card hover:bg-blue-500 hover:text-white transition-all`}><Copy size={16} /></button>
                                            <button className={`p-3 rounded-xl glass-card hover:bg-rose-500 hover:text-white transition-all text-rose-500`}><Trash2 size={16} /></button>
                                        </div>
                                    </div>
                                    <h3 className={`font-black text-xl mb-3 line-clamp-1 group-hover:text-blue-400 transition-colors ${t.text}`}>{c.topic}</h3>
                                    <p className={`text-sm ${t.muted} line-clamp-4 leading-relaxed mb-8 font-medium italic opacity-80 group-hover:opacity-100 transition-opacity`}>{c.body}</p>

                                    <div className="flex items-center justify-between pt-6 border-t border-white/5">
                                        <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-[10px] font-black uppercase tracking-widest rounded-full border border-blue-500/20">{c.type}</span>
                                        <div className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                                            <p className={`text-[10px] font-black uppercase tracking-widest ${t.muted}`}>{new Date(c.created_at).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full pointer-events-none" />
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
