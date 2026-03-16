import React, { useState, useEffect } from 'react';
import {
    Users, UserPlus, Search, X, Edit, Trash2, Mail, Phone, MapPin, Calendar,
    TrendingUp, Activity, Clock, ShieldCheck, ChevronRight, Filter, RefreshCw, Zap
} from 'lucide-react';
import { useTheme } from '../theme';
import { Modal } from '../components/Modal';

export function PageTeam({ dark, toast }) {
    const t = useTheme(dark);
    const COLORS = ["#3b82f6", "#10b981", "#f97316", "#8b5cf6", "#ec4899", "#ef4444", "#06b6d4", "#a855f7"];
    const [members, setMembers] = useState([]);
    const [activity, setActivity] = useState([]);
    const [search, setSearch] = useState("");
    const [showAdd, setShowAdd] = useState(false);
    const blank = { name: "", role: "", email: "", phone: "+1 (555) 000-0000", location: "Remote", avatar_color: COLORS[0], bio: "" };
    const [form, setForm] = useState(blank);

    useEffect(() => {
        fetchTeamData();
    }, []);

    const fetchTeamData = async () => {
        try {
            const [mRes, aRes] = await Promise.all([
                fetch('/api/teams/members/'),
                fetch('/api/teams/activity/')
            ]);
            setMembers(mRes.ok ? await mRes.json() : []);
            setActivity(aRes.ok ? await aRes.json() : []);
        } catch (err) {
            console.error("Failed to fetch team data", err);
        }
    };

    const filtered = (members || []).filter(m =>
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.role.toLowerCase().includes(search.toLowerCase()) ||
        m.email.toLowerCase().includes(search.toLowerCase())
    );

    const handleAddMember = async () => {
        if (!form.name || !form.email || !form.role) { toast("Name, role and email are required"); return; }
        try {
            const res = await fetch('/api/teams/members/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            if (res.ok) {
                toast("Team member activated!");
                setShowAdd(false);
                setForm(blank);
                fetchTeamData();
            }
        } catch (err) { toast("Failed to add member"); }
    };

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
                    <div className="w-16 h-16 rounded-[24px] bg-gradient-to-br from-blue-600 to-indigo-500 flex items-center justify-center text-3xl shadow-xl shadow-blue-500/20">
                        👥
                    </div>
                    <div>
                        <h1 className="text-3xl font-black bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent hub-title">Team Roster</h1>
                        <p className={`text-xs font-black uppercase tracking-[0.22em] ${t.muted} mt-1 opacity-70`}>✦ Collaborative Infrastructure</p>
                    </div>
                </div>

                <div className="flex gap-3 relative z-10">
                    <button onClick={() => { setForm(blank); setShowAdd(true); }} className="px-8 py-3.5 hub-btn-blue text-white rounded-[22px] font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:scale-[1.03] active:scale-[0.95] transition-all">
                        <UserPlus size={18} /> Recruit Member
                    </button>
                    <button onClick={fetchTeamData} className={`p-3.5 rounded-2xl glass-card border flex items-center justify-center hover:bg-white/5 transition-all`}>
                        <RefreshCw size={20} className={t.muted} />
                    </button>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
            </div>

            {/* QUICK STATS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { l: "Total Ops Force", v: members.length, tr: "GLOBAL", ic: Users, c: "from-blue-600 to-indigo-500" },
                    { l: "Active Synchronized", v: members.filter(m => m.status === 'Online').length, tr: "LIVE", ic: Activity, c: "from-emerald-500 to-teal-400" },
                    { l: "Network Latency", v: "12ms", tr: "STABLE", ic: Clock, c: "from-purple-600 to-violet-500" },
                ].map((s, i) => (
                    <div key={i} className="glass-card border rounded-[40px] p-8 group hover:scale-[1.02] transition-all relative overflow-hidden">
                        <div className="flex items-center gap-5">
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.c} flex items-center justify-center text-white shadow-xl group-hover:rotate-6 transition-transform`}>
                                <s.ic size={24} />
                            </div>
                            <div>
                                <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${t.muted}`}>{s.l}</p>
                                <div className="flex items-end gap-2">
                                    <h3 className="text-3xl font-black tracking-tight">{s.v}</h3>
                                    <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-500 mb-1">{s.tr}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* FILTERS */}
            <div className="flex p-2 glass-card border rounded-[30px] items-center gap-4 shadow-inner">
                <div className="pl-6 text-blue-500/50"><Search size={22} /></div>
                <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search nexus by identity, role or encrypted email..."
                    className={`flex-1 bg-transparent py-5 text-sm font-black tracking-wide focus:outline-none placeholder:text-gray-500 ${t.text}`}
                />
                <button className={`p-4 rounded-2xl glass-card border border-white/5 hover:bg-white/5 ${t.muted} mr-2 transition-all`}>
                    <Filter size={20} />
                </button>
            </div>

            {/* MEMBER CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map(m => (
                    <div key={m.id} className="glass-card border rounded-[48px] p-10 hover:border-blue-500/40 transition-all group relative overflow-hidden flex flex-col items-center text-center">
                        <div className="relative mb-8">
                            <div
                                className="w-24 h-24 rounded-[32px] flex items-center justify-center text-white font-black text-3xl shadow-2xl transform group-hover:scale-110 transition-transform duration-500"
                                style={{ background: `linear-gradient(135deg,${m.avatar_color},${m.avatar_color} )`, boxShadow: `0 15px 35px ${m.avatar_color}44` }}
                            >
                                {m.name.split(" ").map(n => n[0]).join("")}
                            </div>
                            <div className={`absolute -bottom-1 -right-1 w-6 h-6 border-4 ${dark ? 'border-[#131525]' : 'border-white'} rounded-full ${m.status === 'Online' ? 'bg-emerald-500' : 'bg-rose-500'} shadow-lg`} />
                        </div>

                        <div className="mb-8">
                            <h3 className="text-2xl font-black tracking-tight">{m.name}</h3>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500 mt-1">{m.role}</p>
                        </div>

                        <div className="w-full space-y-4 mb-10">
                            {[
                                { ic: Mail, v: m.email },
                                { ic: MapPin, v: m.location || 'Remote Node' },
                                { ic: Calendar, v: `Since ${new Date(m.last_active).toLocaleDateString()}` }
                            ].map((info, idx) => (
                                <div key={idx} className="flex items-center gap-3 p-3.5 glass-card border border-white/5 rounded-2xl group/info hover:bg-white/5 transition-all">
                                    <info.ic size={16} className="text-gray-500 group-hover/info:text-blue-500 transition-colors" />
                                    <span className={`text-[11px] font-semibold truncate ${t.muted}`}>{info.v}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-auto w-full pt-8 border-t border-white/5 flex items-center justify-between">
                            <button className="p-3.5 rounded-xl glass-card hover:bg-white/5 text-gray-400 hover:text-white transition-all"><Edit size={16} /></button>
                            <button className="px-6 py-2.5 bg-blue-500/10 text-blue-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all">Audit Trails</button>
                            <button className="p-3.5 rounded-xl glass-card hover:bg-rose-500 text-rose-500 hover:text-white transition-all"><Trash2 size={16} /></button>
                        </div>

                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full pointer-events-none" />
                    </div>
                ))}
            </div>

            {/* ADD MODAL */}
            {showAdd && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300">
                    <div className="glass-card w-full max-w-2xl rounded-[48px] shadow-2xl overflow-hidden border border-white/10 p-12">
                        <div className="flex items-center justify-between mb-10">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-xl shadow-xl shadow-blue-500/20">👤</div>
                                <h2 className="text-3xl font-black">Recruit Node</h2>
                            </div>
                            <button onClick={() => setShowAdd(false)} className="w-12 h-12 rounded-2xl glass-card border border-white/10 text-gray-400 hover:text-white flex items-center justify-center transition-all bg-white/5 hover:bg-white/10"><X size={24} /></button>
                        </div>

                        <div className="space-y-8">
                            <div>
                                <label className="text-[10px] font-black uppercase tracking-widest text-blue-500 mb-3 block">Color ID System</label>
                                <div className="flex gap-3 flex-wrap">{COLORS.map(c => <button key={c} onClick={() => setForm({ ...form, avatar_color: c })} className={`w-10 h-10 rounded-xl transition-all ${form.avatar_color === c ? "ring-4 ring-blue-500 ring-offset-4" : "opacity-40 hover:opacity-100"}`} style={{ background: c }} />)}</div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div><label className="text-[10px] font-black uppercase text-gray-500 mb-2 block">FULL IDENTITY</label><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Jane Smith" className={`w-full bg-white/5 border border-white/5 rounded-2xl p-4 text-sm font-black focus:border-blue-500 outline-none ${t.text}`} /></div>
                                <div><label className="text-[10px] font-black uppercase text-gray-500 mb-2 block">ROLE ACCESS</label><input value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} placeholder="Lead Intelligence" className={`w-full bg-white/5 border border-white/5 rounded-2xl p-4 text-sm font-black focus:border-blue-500 outline-none ${t.text}`} /></div>
                                <div className="col-span-2"><label className="text-[10px] font-black uppercase text-gray-500 mb-2 block">NETWORK EMAIL</label><input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="jane@nexus.hub" className={`w-full bg-white/5 border border-white/5 rounded-2xl p-4 text-sm font-black focus:border-blue-500 outline-none ${t.text}`} /></div>
                            </div>

                            <div className="flex gap-4 pt-6">
                                <button onClick={handleAddMember} className="flex-1 py-5 hub-btn-blue text-white rounded-[24px] font-black text-sm uppercase tracking-widest shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all">INITIALIZE ACTIVATION</button>
                                <button onClick={() => setShowAdd(false)} className={`px-10 py-5 glass-card border rounded-[24px] font-black text-xs uppercase tracking-widest ${t.hover} ${t.text}`}>ABORT</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
