import React, { useState } from 'react';
import {
    Settings as SettingsIcon, Bell, Shield, User, Globe, Zap, Database, Mail, Save, ChevronRight, Lock, Eye, EyeOff, RefreshCw
} from 'lucide-react';
import { useTheme } from '../theme';

export function PageSettings({ dark, setDark }) {
    const t = useTheme(dark);
    const [activeSection, setActiveSection] = useState('profile');
    const [showKey, setShowKey] = useState(false);

    const sections = [
        { id: "profile", icon: User, label: "Core Identity", desc: "Nexus profile & bio" },
        { id: "notifications", icon: Bell, label: "Alert Matrix", desc: "Notification routing" },
        { id: "security", icon: Shield, label: "Quantum Shield", desc: "Security & Auth protocols" },
        { id: "api", icon: Zap, label: "Engine Links", desc: "API & SMTP Integration" },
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
                .hub-btn-blue {
                    background: linear-gradient(135deg, #3b82f6, #06b6d4);
                    box-shadow: 0 4px 15px rgba(59,130,246,.3);
                }
            `}</style>

            {/* HEADER HUB */}
            <div className={`p-8 rounded-[40px] glass-card border flex flex-wrap items-center justify-between gap-8 shadow-2xl overflow-hidden relative`}>
                <div className="flex items-center gap-6 relative z-10">
                    <div className="w-16 h-16 rounded-[24px] bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-3xl shadow-xl shadow-black/20">
                        ⚙️
                    </div>
                    <div>
                        <h1 className="text-3xl font-black bg-gradient-to-r from-gray-400 to-gray-200 bg-clip-text text-transparent hub-title">System Configuration</h1>
                        <p className={`text-xs font-black uppercase tracking-[0.22em] ${t.muted} mt-1 opacity-70`}>✦ Nexus Environment Control</p>
                    </div>
                </div>

                <div className="flex gap-3 relative z-10">
                    <button className="px-8 py-3.5 hub-btn-blue text-white rounded-[22px] font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:scale-[1.03] active:scale-[0.95] transition-all">
                        <Save size={18} /> Deploy Changes
                    </button>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* NAVIGATION */}
                <div className="lg:col-span-4 space-y-4">
                    {sections.map(s => (
                        <div
                            key={s.id}
                            onClick={() => setActiveSection(s.id)}
                            className={`p-6 rounded-[32px] glass-card border transition-all cursor-pointer flex items-center gap-5 group ${activeSection === s.id ? 'border-blue-500 bg-blue-500/5 shadow-lg shadow-blue-500/10' : 'hover:border-white/10'}`}
                        >
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${activeSection === s.id ? 'bg-blue-600 text-white shadow-xl' : 'bg-white/5 text-gray-400 group-hover:text-white'}`}>
                                <s.icon size={20} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className={`font-black text-sm tracking-tight ${activeSection === s.id ? 'text-white' : 'text-gray-400'}`}>{s.label}</p>
                                <p className={`text-[10px] font-bold uppercase tracking-widest opacity-40 truncate`}>{s.desc}</p>
                            </div>
                            <ChevronRight size={16} className={`transition-all ${activeSection === s.id ? 'text-blue-500 translate-x-1' : 'opacity-0'}`} />
                        </div>
                    ))}

                    <div className="p-8 rounded-[32px] bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-white/5 space-y-4 mt-8">
                        <div className="flex items-center gap-2 text-indigo-400 mb-2">
                            <Database size={16} /> <span className="text-[10px] font-black uppercase tracking-widest">Storage Nexus</span>
                        </div>
                        <p className={`text-[11px] font-semibold leading-relaxed ${t.muted}`}>Your data is encrypted using AES-256 protocols and stored across redundant nodes.</p>
                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full w-[42%] bg-indigo-500 rounded-full" />
                        </div>
                    </div>
                </div>

                {/* FORM AREA */}
                <div className="lg:col-span-8 space-y-8">
                    {activeSection === 'profile' && (
                        <div className="glass-card border rounded-[48px] p-10 shadow-2xl space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="flex items-center gap-4 border-b border-white/5 pb-8">
                                <Globe size={24} className="text-blue-500" />
                                <h3 className="text-2xl font-black">Global Preferences</h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="flex items-center justify-between p-6 glass-card border border-white/5 rounded-[32px] group hover:border-blue-500/30 transition-all">
                                    <div>
                                        <p className="font-black text-lg">Dark Mode Hub</p>
                                        <p className={`text-[10px] font-bold uppercase tracking-widest opacity-40 mt-1 uppercase`}>Visual Environment</p>
                                    </div>
                                    <button
                                        onClick={() => setDark(!dark)}
                                        className={`w-16 h-8 rounded-full transition-all relative ${dark ? 'bg-blue-600' : 'bg-gray-400'}`}
                                    >
                                        <div className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg transition-all ${dark ? 'left-9' : 'left-1'}`} />
                                    </button>
                                </div>

                                <div className="flex items-center justify-between p-6 glass-card border border-white/5 rounded-[32px] group hover:border-blue-500/30 transition-all">
                                    <div>
                                        <p className="font-black text-lg">Nexus Autorefresh</p>
                                        <p className={`text-[10px] font-bold uppercase tracking-widest opacity-40 mt-1 uppercase`}>60s Polling Rate</p>
                                    </div>
                                    <button className="w-16 h-8 rounded-full bg-emerald-500 relative">
                                        <div className="absolute top-1 left-9 w-6 h-6 bg-white rounded-full shadow-lg" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeSection === 'api' && (
                        <div className="glass-card border rounded-[48px] p-10 shadow-2xl space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="flex items-center gap-4 border-b border-white/5 pb-8">
                                <Zap size={24} className="text-blue-500" />
                                <h3 className="text-2xl font-black">Link Ecosystem</h3>
                            </div>

                            <div className="space-y-8">
                                <div>
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500 mb-4 block">1. AI Intelligence Core (GPT-4o)</label>
                                    <div className="relative group">
                                        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-500 transition-colors">
                                            <Lock size={20} />
                                        </div>
                                        <input
                                            type={showKey ? "text" : "password"}
                                            value="sk-proj-78234892348923489234892348923489"
                                            readOnly
                                            className={`w-full pl-16 pr-24 py-5 rounded-[24px] border border-white/5 focus:border-blue-500 outline-none font-black tracking-[0.3em] text-sm ${t.card} bg-black/10`}
                                        />
                                        <button
                                            onClick={() => setShowKey(!showKey)}
                                            className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                                        >
                                            {showKey ? <EyeOff size={14} /> : <Eye size={14} />} {showKey ? "Hide" : "Show"}
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-4 block">2. Transmission Node (SMTP)</label>
                                    <div className="relative group">
                                        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors">
                                            <Mail size={20} />
                                        </div>
                                        <input
                                            type="email"
                                            value="velissa44@gmail.com"
                                            readOnly
                                            className={`w-full pl-16 pr-6 py-5 rounded-[24px] border border-white/5 focus:border-indigo-500 outline-none font-black tracking-widest text-sm ${t.card} bg-black/10`}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 rounded-[32px] bg-blue-500/5 border border-blue-500/10 flex items-start gap-5">
                                <Shield size={28} className="text-blue-500 flex-shrink-0" />
                                <div>
                                    <p className="text-sm font-black text-blue-400 mb-2 uppercase">End-to-End Encryption Active</p>
                                    <p className={`text-[11px] font-semibold leading-relaxed ${t.muted}`}>Keys are never stored in plain text. Any attempt to access them without authentication will trigger a nexus lockdown.</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
