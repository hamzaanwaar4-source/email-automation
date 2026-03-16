import React, { useState, useEffect } from 'react';
import {
    Mail, RefreshCw, Send, Search, Filter, AlertCircle, CheckCircle,
    Zap, Eye, MoreVertical, Plus, FileSpreadsheet, X, Loader2,
    Award, Globe, BarChart3, TrendingUp, ThumbsUp, Trash2, UserPlus,
    Layout, PieChart, Users, Settings, Target, ChevronRight
} from 'lucide-react';
import { useTheme } from '../theme';

export function PageEmail({ dark, emails, onFetch, onDraft, stats }) {
    const t = useTheme(dark);
    const [activeTab, setActiveTab] = useState('campaigns');
    const [showCompose, setShowCompose] = useState(false);
    const [showBulk, setShowBulk] = useState(false);

    // UI Local State for Demo/Functionality
    const [search, setSearch] = useState("");
    const [pendingEmails, setPendingEmails] = useState([]);
    const [topic, setTopic] = useState("");
    const [subject, setSubject] = useState("AI Business Update");
    const [recipients, setRecipients] = useState("");
    const [bulkFile, setBulkFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [filterStatus, setFilterStatus] = useState("All Messages");

    // Business Intelligence Params (from User's code)
    const [purpose, setPurpose] = useState('realestate');
    const [tone, setTone] = useState('Professional');
    const [rName, setRName] = useState("");
    const [rCmp, setRCmp] = useState("");
    const [rRole, setRRole] = useState("");
    const [rPain, setRPain] = useState("");
    const [myCo, setMyCo] = useState("PropMax Realty Group");

    const filtered = emails?.filter(e => {
        const matchesSearch = e.subject.toLowerCase().includes(search.toLowerCase()) ||
            e.sender.toLowerCase().includes(search.toLowerCase());

        if (filterStatus === "Unprocessed") {
            // Unprocessed means no AI responses have been generated for this email yet
            return matchesSearch && (!e.responses || e.responses.length === 0);
        }
        if (filterStatus === "Sent Drafts") {
            // Emails where at least one response exists and has been sent
            return matchesSearch && e.responses?.some(r => r.sent_at);
        }
        if (filterStatus === "Campaign Results") {
            // Heuristic for campaign-related emails
            return matchesSearch && (e.subject.toLowerCase().includes("campaign") || e.subject.toLowerCase().includes("launch"));
        }

        return matchesSearch;
    }) || [];

    const handleCompose = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);
        try {
            const res = await fetch('/api/email/compose/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    subject,
                    topic: `${purpose.toUpperCase()} Update: ${topic}. For ${rName} at ${rCmp} (${rRole}). Pain Point: ${rPain}. Tone: ${tone}`,
                    recipients: recipients.split(',').map(email => email.trim())
                })
            });
            const data = await res.json();
            setResult(data);
            if (res.ok) {
                setTopic("");
                setRecipients("");
            }
        } catch (err) {
            setResult({ error: "Failed to send emails" });
        } finally {
            setLoading(false);
        }
    };

    const handleBulk = async (e) => {
        e.preventDefault();
        if (!bulkFile) return;
        setLoading(true);
        setResult(null);
        const formData = new FormData();
        formData.append('file', bulkFile);
        formData.append('subject', subject);
        formData.append('topic', topic);

        try {
            const res = await fetch('/api/email/bulk-send/', {
                method: 'POST',
                body: formData
            });
            const data = await res.json();
            setResult(data);
            if (res.ok) {
                setTopic("");
                setBulkFile(null);
            }
        } catch (err) {
            setResult({ error: "Failed to process bulk send" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
            {/* INLINE CSS FOR PREMIUM HUB STYLING */}
            <style>{`
                .clash-font { font-family: 'DM Sans', sans-serif; }
                .glass-card { 
                    background: ${dark ? 'rgba(19, 21, 37, 0.7)' : 'rgba(255, 255, 255, 0.8)'};
                    backdrop-filter: blur(12px);
                    border: 1px solid ${dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'};
                }
                .logo-hub {
                    background: linear-gradient(135deg, #3b82f6, #06b6d4);
                    box-shadow: 0 0 18px rgba(59,130,246,.35);
                }
                .hub-btn-blue {
                    background: linear-gradient(135deg, #3b82f6, #06b6d4);
                    box-shadow: 0 3px 12px rgba(59,130,246,.28);
                }
                .hub-btn-purple {
                    background: linear-gradient(135deg, #8b5cf6, #6d28d9);
                    box-shadow: 0 3px 12px rgba(139,92,246,.28);
                }
                .hub-purpose-card {
                    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
                }
                .hub-purpose-card.active {
                    border-color: #3b82f6;
                    background: rgba(59, 130, 246, 0.1);
                    color: #3b82f6;
                    transform: translateY(-2px);
                }
            `}</style>

            {/* HEADER HUB */}
            <div className={`p-6 rounded-3xl glass-card border flex flex-wrap items-center justify-between gap-6`}>
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl logo-hub flex items-center justify-center text-2xl shadow-xl">
                        📧
                    </div>
                    <div>
                        <h1 className="text-2xl font-black bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Email Marketing Hub</h1>
                        <p className={`text-xs font-semibold ${t.muted}`}>Create, send & track professional AI campaigns</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => setShowCompose(true)} className="px-6 py-3 hub-btn-blue text-white rounded-xl font-bold flex items-center gap-2 hover:scale-[1.03] transition-all">
                        <Plus size={18} /> New Email
                    </button>
                    <button onClick={() => setShowBulk(true)} className="px-6 py-3 hub-btn-purple text-white rounded-xl font-bold flex items-center gap-2 hover:scale-[1.03] transition-all">
                        <Zap size={18} /> Launch Campaign
                    </button>
                    <button onClick={onFetch} className={`px-4 py-3 rounded-xl border ${t.border} ${t.text} hover:bg-white/5 transition-all`}>
                        <RefreshCw size={18} />
                    </button>
                </div>
            </div>

            {/* QUICK STATS HUB */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { l: "Total Sent", v: "12.4K", tr: "+18%", ic: Send, c: "from-blue-500 to-cyan-500" },
                    { l: "Avg Open Rate", v: "78.2%", tr: "+5.3%", ic: Eye, c: "from-emerald-500 to-teal-500" },
                    { l: "Click Rate", v: "34.6%", tr: "+2.1%", ic: BarChart3, c: "from-violet-500 to-purple-500" },
                    { l: "Active Hub", v: stats?.summary?.unread_emails || "0", tr: "Unread", ic: Mail, c: "from-orange-500 to-amber-500" },
                ].map((s, i) => (
                    <div key={i} className={`p-6 rounded-3xl glass-card border relative overflow-hidden group hover:scale-[1.02] transition-all`}>
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.c} flex items-center justify-center text-white mb-4 shadow-lg group-hover:rotate-6 transition-transform`}>
                            <s.ic size={24} />
                        </div>
                        <p className={`text-[11px] font-black uppercase tracking-widest ${t.muted} mb-1`}>{s.l}</p>
                        <h3 className="text-3xl font-black">{s.v}</h3>
                        <div className="mt-3 flex items-center gap-2">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500">↗ {s.tr}</span>
                            <span className={`text-[10px] ${t.muted}`}>vs last month</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* HUB TABS */}
            <div className="flex gap-2 p-1.5 glass-card border rounded-2xl w-fit">
                {[
                    { id: 'campaigns', l: '📋 Campaigns', ic: Mail },
                    { id: 'templates', l: '📚 Templates', ic: Layout },
                    { id: 'analytics', l: '📊 Analytics', ic: BarChart3 },
                    { id: 'agents', l: '👤 Agent Profiles', ic: Users },
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === tab.id ? 'bg-blue-600 text-white shadow-lg' : `${t.muted} hover:text-white hover:bg-white/5`}`}
                    >
                        {tab.l}
                    </button>
                ))}
            </div>

            {/* TAB CONTENT: CAMPAIGNS (INBOX) */}
            {activeTab === 'campaigns' && (
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    <div className="lg:col-span-1 space-y-4">
                        <div className="glass-card border rounded-3xl p-6">
                            <h4 className="font-bold mb-4 flex items-center gap-2 text-blue-500"><Target size={18} /> Status Filter</h4>
                            <div className="space-y-2">
                                {['All Messages', 'Unprocessed', 'Sent Drafts', 'Campaign Results'].map((f) => (
                                    <button
                                        key={f}
                                        onClick={() => setFilterStatus(f)}
                                        className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all ${filterStatus === f ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20 shadow-inner' : `${t.muted} hover:bg-white/5`}`}
                                    >
                                        {f}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-3 space-y-4">
                        <div className="p-2 glass-card border rounded-2xl flex items-center gap-3">
                            <div className="pl-4 text-gray-400"><Search size={20} /></div>
                            <input
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="Search campaigns, sirs, or topics..."
                                className="flex-1 bg-transparent py-4 text-sm font-medium outline-none"
                            />
                            <button className={`p-3 rounded-xl hover:bg-white/5 ${t.muted}`}><Filter size={20} /></button>
                        </div>

                        <div className="glass-card border rounded-3xl overflow-hidden divide-y divide-white/5 max-h-[700px] overflow-y-auto">
                            {filtered.length === 0 ? (
                                <div className={`p-32 text-center ${t.muted}`}>
                                    <div className="w-20 h-20 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto mb-6 text-blue-500 opacity-50">
                                        <Mail size={40} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">No active campaigns</h3>
                                    <p>Start your first AI campaign to see results here.</p>
                                </div>
                            ) : (
                                filtered.map(e => (
                                    <div key={e.id} className="p-8 hover:bg-white/[0.02] bg-transparent transition-all group flex items-start gap-6 border-b border-white/5">
                                        <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10 flex items-center justify-center font-black text-blue-500 text-2xl flex-shrink-0 group-hover:scale-105 transition-transform shadow-inner">
                                            {e.sender[0].toUpperCase()}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-3">
                                                    <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-[10px] font-black uppercase rounded-full border border-blue-500/20 tracking-widest">{e.category || 'INQUIRY'}</span>
                                                    <span className={`text-[10px] font-bold ${t.muted}`}>{new Date(e.received_at).toLocaleDateString()}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <button onClick={() => onDraft(e.id)} className="p-2.5 rounded-xl bg-blue-600/10 text-blue-500 hover:bg-blue-600 hover:text-white transition-all"><Zap size={16} /></button>
                                                    <button className="p-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white transition-all"><MoreVertical size={16} /></button>
                                                </div>
                                            </div>
                                            <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors truncate">{e.subject}</h3>
                                            <p className={`text-sm leading-relaxed ${t.muted} line-clamp-2`}>{e.body}</p>
                                            <div className="mt-5 flex items-center gap-4">
                                                <button onClick={() => onDraft(e.id)} className="px-6 py-2.5 bg-blue-600 text-white text-xs font-black rounded-xl shadow-lg shadow-blue-600/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2">
                                                    <Zap size={14} /> AI REPLY
                                                </button>
                                                <button className="px-6 py-2.5 bg-white/5 text-white text-xs font-black rounded-xl hover:bg-white/10 transition-all">VIEW DETAILS</button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* TAB CONTENT: TEMPLATES HUB (From User Code) */}
            {activeTab === 'templates' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { id: 't1', n: 'Luxury Real Estate', c: 'Property · Luxury', g: '🏡', clr: 'from-[#1c0a00] via-[#5a2d0c] to-[#1c0a00]', p: 'realestate', t: 'Luxury' },
                        { id: 't2', n: 'Flash Sale Pulse', c: 'Retail · Urgent', g: '🛒', clr: 'from-[#0f172a] to-[#1e3a8a]', p: 'ecommerce', t: 'Urgent' },
                        { id: 't3', n: 'SaaS Launch Pro', c: 'Tech · Professional', g: '🚀', clr: 'from-[#1e1b4b] to-[#4c1d95]', p: 'saas', t: 'Professional' },
                        { id: 't4', n: 'Dinner Specials', c: 'Food · Casual', g: '🍽️', clr: 'from-[#1a0a00] to-[#7c2d12]', p: 'restaurant', t: 'Casual' },
                        { id: 't5', n: 'Patient Care Outreach', c: 'Health · Hub', g: '🏥', clr: 'from-[#052e16] to-[#14532d]', p: 'healthcare', t: 'Professional' },
                        { id: 't6', n: 'Webinar Invite High', c: 'Events · Persuasive', g: '🎫', clr: 'from-[#0a1628] to-[#1e3a5f]', p: 'event', t: 'Persuasive' },
                        { id: 't7', n: 'Onboarding Part 1', c: 'SaaS · Welcome', g: '👋', clr: 'from-[#0c1a38] to-[#1e40af]', p: 'saas', t: 'Professional' },
                        { id: 't8', n: 'Open House Surge', c: 'Real Estate · Urgent', g: '🏠', clr: 'from-[#14080a] to-[#7f1d1d]', p: 'realestate', t: 'Urgent' },
                    ].map(tmp => (
                        <div key={tmp.id} className="rounded-3xl glass-card border overflow-hidden group cursor-pointer hover:scale-[1.03] transition-all">
                            <div className={`h-40 bg-gradient-to-br ${tmp.clr} flex items-center justify-center text-5xl relative overflow-hidden`}>
                                <div className="z-10 group-hover:scale-125 transition-transform duration-500">{tmp.g}</div>
                                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute bottom-4 left-4 right-4 text-center">
                                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/50">{tmp.p}</span>
                                </div>
                            </div>
                            <div className="p-5">
                                <h4 className="font-bold text-lg mb-1">{tmp.n}</h4>
                                <p className={`text-[10px] font-black uppercase tracking-widest ${t.muted} mb-4`}>{tmp.c}</p>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => {
                                            setPurpose(tmp.p);
                                            setTone(tmp.t);
                                            setShowCompose(true);
                                        }}
                                        className="flex-1 py-2 rounded-xl bg-blue-600 text-white text-[11px] font-black shadow-lg shadow-blue-600/10"
                                    >
                                        USE TEMPLATE
                                    </button>
                                    <button className="px-3 py-2 rounded-xl bg-white/5 text-gray-400"><Eye size={16} /></button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* TAB CONTENT: ANALYTICS HUB */}
            {activeTab === 'analytics' && (
                <div className="space-y-6">
                    <div className="p-8 rounded-3xl glass-card border">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-black">Performance Pulse</h3>
                            <div className="flex gap-6">
                                <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-blue-500" /> <span className="text-[10px] font-black uppercase text-gray-400">Total Sent</span></div>
                                <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> <span className="text-[10px] font-black uppercase text-gray-400">Unique Opens</span></div>
                                <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-orange-500" /> <span className="text-[10px] font-black uppercase text-gray-400">Click Throughs</span></div>
                            </div>
                        </div>
                        <div className="h-64 flex items-end gap-1.5 pt-4">
                            {[65, 45, 80, 55, 90, 75, 85].map((h, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-3">
                                    <div className="w-full flex justify-center items-end gap-1 h-full">
                                        <div style={{ height: `${h}%` }} className="w-3 rounded-t-full bg-blue-500/80 hover:bg-blue-500 transition-all opacity-80" />
                                        <div style={{ height: `${h * 0.7}%` }} className="w-3 rounded-t-full bg-emerald-500/80 hover:bg-emerald-500 transition-all opacity-80" />
                                        <div style={{ height: `${h * 0.3}%` }} className="w-3 rounded-t-full bg-orange-500/80 hover:bg-orange-500 transition-all opacity-80" />
                                    </div>
                                    <span className={`text-[10px] font-black ${t.muted}`}>{['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'][i]}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* TAB CONTENT: AGENT PROFILES (From User Code) */}
            {activeTab === 'agents' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="p-8 rounded-3xl glass-card border">
                        <h3 className="text-xl font-black mb-6 flex items-center gap-2"><Plus className="text-blue-500" /> Create Master Agent</h3>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="col-span-2">
                                <div className="w-full h-40 rounded-3xl border-2 border-dashed border-white/5 bg-black/10 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500/50 hover:bg-blue-500/5 transition-all">
                                    <UserPlus size={40} className="text-gray-500 mb-2" />
                                    <p className="text-xs font-bold text-gray-400 italic">Drag/Drop Agent Signature Image</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div><label className="text-[10px] font-black uppercase tracking-widest text-gray-500 block mb-2">FULL NAME</label><input value={myCo} onChange={e => setMyCo(e.target.value)} className="w-full bg-white/5 border border-white/5 rounded-xl p-3 text-sm focus:border-blue-500 outline-none" placeholder="Sarah Johnson" /></div>
                                <div><label className="text-[10px] font-black uppercase tracking-widest text-gray-500 block mb-2">ROLE TITLE</label><input className="w-full bg-white/5 border border-white/5 rounded-xl p-3 text-sm focus:border-blue-500 outline-none" placeholder="Senior Property Consultant" /></div>
                            </div>
                            <div className="space-y-4">
                                <div><label className="text-[10px] font-black uppercase tracking-widest text-gray-500 block mb-2">AUTH EMAIL</label><input className="w-full bg-white/5 border border-white/5 rounded-xl p-3 text-sm focus:border-blue-500 outline-none" placeholder="s.johnson@propmax.com" /></div>
                                <div><label className="text-[10px] font-black uppercase tracking-widest text-gray-500 block mb-2">MOBILE CONTACT</label><input className="w-full bg-white/5 border border-white/5 rounded-xl p-3 text-sm focus:border-blue-500 outline-none" placeholder="+1 (555) 234-5678" /></div>
                            </div>
                            <div className="col-span-2">
                                <button className="w-full py-4 hub-btn-blue text-white rounded-2xl font-black shadow-xl">ACTIVATE AGENT PROFILE</button>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between px-2">
                            <h3 className="text-xl font-black">Agent Roster</h3>
                            <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Members: 02</span>
                        </div>
                        {[
                            { n: 'Michael Torres', r: 'Senior Agent · DRE# 01984523', g: '👨💼', c: 'from-blue-500 to-indigo-500' },
                            { n: 'Sarah Johnson', r: 'Associate · DRE# 02156789', g: '👩💼', c: 'from-violet-500 to-purple-500' }
                        ].map((ag, i) => (
                            <div key={i} className="p-6 rounded-3xl glass-card border flex items-center gap-6 group cursor-pointer hover:border-blue-500/50 transition-all">
                                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${ag.c} flex items-center justify-center text-3xl shadow-xl flex-shrink-0 group-hover:scale-110 transition-transform`}>{ag.g}</div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <h4 className="font-bold text-lg">{ag.n}</h4>
                                        {i === 0 && <span className="px-2 py-0.5 bg-blue-500 text-[8px] font-black rounded-full uppercase tracking-tighter shadow-lg shadow-blue-500/20">DEFAULT SENDER</span>}
                                    </div>
                                    <p className="text-xs font-semibold text-gray-400">{ag.r}</p>
                                    <div className="mt-2 flex gap-3 text-[10px] font-bold text-gray-500 uppercase">
                                        <span>📧 m.torres@hub.io</span>
                                        <span>📱 +1 (555) 902-12</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button className="p-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white transition-all"><Settings size={16} /></button>
                                    <button className="p-2.5 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition-all"><Trash2 size={16} /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* INTEGRATED COMPOSE MODAL (From User Logic) */}
            {showCompose && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-xl animate-in fade-in duration-300">
                    <div className="glass-card w-full max-w-4xl rounded-[40px] shadow-2xl overflow-hidden border border-white/10 flex flex-col max-h-[90vh]">
                        <div className="p-10 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl logo-hub flex items-center justify-center text-xl">🚀</div>
                                <div>
                                    <h2 className="text-2xl font-black text-white">AI Smart Campaign</h2>
                                    <p className="text-xs font-bold text-blue-400 uppercase tracking-widest italic">Industry Specific Persona Generation</p>
                                </div>
                            </div>
                            <button onClick={() => setShowCompose(false)} className="w-12 h-12 rounded-2xl glass-card border border-white/10 text-gray-400 hover:text-white flex items-center justify-center transition-all bg-white/5 hover:bg-white/10"><X size={24} /></button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
                            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
                                {/* LEFT PARAMS */}
                                <div className="lg:col-span-3 space-y-8">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500/80 mb-2 block">1. Targeting Ecosystem</label>
                                        <div className="grid grid-cols-3 gap-3">
                                            {[
                                                { id: 'realestate', g: '🏠', l: 'Real Estate' },
                                                { id: 'ecommerce', g: '🛒', l: 'E-Comm' },
                                                { id: 'saas', g: '💻', l: 'SaaS Tech' },
                                                { id: 'restaurant', g: '🍽️', l: 'Restaurant' },
                                                { id: 'healthcare', g: '🏥', l: 'Health' },
                                                { id: 'event', g: '🎫', l: 'Events' }
                                            ].map(p => (
                                                <div
                                                    key={p.id}
                                                    onClick={() => setPurpose(p.id)}
                                                    className={`hub-purpose-card p-4 rounded-3xl border cursor-pointer text-center ${purpose === p.id ? 'active' : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/20'}`}
                                                >
                                                    <div className="text-3xl mb-2">{p.g}</div>
                                                    <div className="text-[10px] font-black uppercase tracking-wider">{p.l}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 block mb-3">RECIPIENT SENDER</label>
                                            <input value={recipients} onChange={e => setRecipients(e.target.value)} className="w-full bg-white/5 border border-white/5 rounded-2xl p-4 text-sm focus:border-blue-500 outline-none" placeholder="john@example.com" />
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 block mb-3">EMAIL SUBJECT</label>
                                            <input value={subject} onChange={e => setSubject(e.target.value)} className="w-full bg-white/5 border border-white/5 rounded-2xl p-4 text-sm focus:border-blue-500 outline-none font-bold" placeholder="An Exclusive Opportunity..." />
                                        </div>
                                    </div>

                                    <div className="p-8 rounded-[32px] bg-blue-500/5 border border-blue-500/10 space-y-6">
                                        <div className="flex items-center gap-2 text-blue-400 mb-2">
                                            <Zap size={16} /> <span className="text-[10px] font-black uppercase tracking-widest">Persona Intelligence</span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-6">
                                            <div><label className="text-[9px] font-black uppercase text-gray-500 mb-2 block">CONTACT NAME</label><input value={rName} onChange={e => setRName(e.target.value)} className="w-full bg-black/20 border border-white/5 rounded-xl p-3 text-sm" placeholder="John Smith" /></div>
                                            <div><label className="text-[9px] font-black uppercase text-gray-500 mb-2 block">THEIR COMPANY</label><input value={rCmp} onChange={e => setRCmp(e.target.value)} className="w-full bg-black/20 border border-white/5 rounded-xl p-3 text-sm" placeholder="Acme Global" /></div>
                                            <div><label className="text-[9px] font-black uppercase text-gray-500 mb-2 block">THEIR ROLE</label><input value={rRole} onChange={e => setRRole(e.target.value)} className="w-full bg-black/20 border border-white/5 rounded-xl p-3 text-sm" placeholder="CEO / Director" /></div>
                                            <div><label className="text-[9px] font-black uppercase text-gray-500 mb-2 block">PAIN POINT</label><input value={rPain} onChange={e => setRPain(e.target.value)} className="w-full bg-black/20 border border-white/5 rounded-xl p-3 text-sm" placeholder="ROI, Efficiency" /></div>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 block mb-3">AI CAMPAIGN TOPIC</label>
                                        <textarea value={topic} onChange={e => setTopic(e.target.value)} rows={4} className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 text-sm focus:border-blue-500 outline-none leading-relaxed" placeholder="Describe the core message AI should expand into a high-converting master email..."></textarea>
                                    </div>
                                </div>

                                {/* RIGHT PREVIEW / ACTIONS */}
                                <div className="lg:col-span-2 space-y-8">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 block mb-2">3. DELIVERY TONE</label>
                                        <div className="flex flex-wrap gap-2">
                                            {['Luxury', 'Professional', 'Persuasive', 'Urgent', 'Casual'].map(t => (
                                                <button key={t} onClick={() => setTone(t)} className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${tone === t ? 'bg-blue-600 text-white shadow-lg' : 'bg-white/5 text-gray-500 hover:text-white'}`}>
                                                    {t}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="p-8 rounded-3xl glass-card border border-white/10 bg-black/20 flex flex-col items-center justify-center text-center space-y-4 min-h-[300px]">
                                        <div className="text-4xl">🤖</div>
                                        <div>
                                            <h4 className="text-lg font-black text-white">AI Engine Standby</h4>
                                            <p className={`text-xs mt-2 ${t.muted}`}>Targeting: <span className="text-blue-500 uppercase font-black">{purpose}</span> Ecosystem</p>
                                        </div>
                                        <div className="w-full space-y-4 pt-4">
                                            {result && result.generated_body && (
                                                <div className="text-left p-4 rounded-2xl bg-white/5 text-[11px] leading-relaxed max-h-40 overflow-y-auto italic text-blue-100">
                                                    {result.generated_body}
                                                </div>
                                            )}

                                            {result && result.error && (
                                                <p className="text-rose-500 text-xs font-bold">{result.error}</p>
                                            )}

                                            <button
                                                onClick={handleCompose}
                                                disabled={loading}
                                                className="w-full py-5 hub-btn-blue text-white rounded-2xl text-base font-black flex items-center justify-center gap-3 active:scale-[0.98] transition-all disabled:opacity-50"
                                            >
                                                {loading ? <Loader2 className="animate-spin" /> : <><Send size={20} /> LAUNCH AI CAMPAIGN</>}
                                            </button>
                                            {result && result.sent && (
                                                <p className="text-emerald-500 text-xs font-black uppercase tracking-widest animate-pulse">✓ SUCCESS: SENT TO {result.sent.length} CAMPAIGN MEMBERS</p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="p-6 rounded-2xl border border-yellow-500/20 bg-yellow-500/5 flex items-start gap-4">
                                        <AlertCircle size={24} className="text-yellow-500 flex-shrink-0" />
                                        <p className="text-[10px] font-bold text-yellow-500 leading-relaxed uppercase tracking-wider">
                                            Note: AI Engine uses "gpt-4o" for hyper-personalized industry emails. Estimated tokens: ~450 per send.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* BULK SEND MODAL (Slightly simplified rich version) */}
            {showBulk && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-xl animate-in zoom-in-95 duration-300">
                    <div className="glass-card w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden border border-white/10">
                        <div className="p-8 border-b border-white/5 flex items-center justify-between bg-indigo-600 text-white">
                            <div className="flex items-center gap-3">
                                <FileSpreadsheet size={24} />
                                <h2 className="text-2xl font-black">Excel Master Campaign</h2>
                            </div>
                            <button onClick={() => setShowBulk(false)} className="w-10 h-10 rounded-2xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"><X size={20} /></button>
                        </div>
                        <form onSubmit={handleBulk} className="p-10 space-y-8">
                            <div className="p-12 border-2 border-dashed rounded-[32px] border-indigo-500/30 bg-indigo-500/5 text-center group hover:border-indigo-500/60 transition-all">
                                <FileSpreadsheet size={48} className="mx-auto mb-4 text-indigo-500 opacity-50 group-hover:scale-110 transition-transform" />
                                <p className="text-sm font-black text-indigo-200 mb-6">Drop Excel Campaign List here</p>
                                <input
                                    type="file"
                                    accept=".xlsx,.xls"
                                    onChange={e => setBulkFile(e.target.files[0])}
                                    className="hidden"
                                    id="hub-bulk-file"
                                />
                                <label
                                    htmlFor="hub-bulk-file"
                                    className="px-8 py-3 bg-indigo-600 text-white rounded-xl text-xs font-black cursor-pointer hover:bg-indigo-700 shadow-lg shadow-indigo-600/30 inline-block transition-all"
                                >
                                    {bulkFile ? bulkFile.name : "BROWSE SYSTEM FILES"}
                                </label>
                            </div>

                            <div className="space-y-4">
                                <label className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Campaign Global Topic</label>
                                <textarea value={topic} onChange={e => setTopic(e.target.value)} rows={3} className="w-full bg-white/5 border border-white/5 rounded-2xl p-4 text-sm focus:border-indigo-500 outline-none" placeholder="Targeting all leads with our spring collection discount..."></textarea>
                            </div>

                            {result && (
                                <div className={`p-4 rounded-2xl text-sm font-bold ${result.error ? 'bg-rose-500/10 text-rose-500' : 'bg-emerald-500/10 text-emerald-500'}`}>
                                    {result.error || `✓ Found ${result.total_found} emails. Successfully launched to ${result.sent?.length || 0} members.`}
                                </div>
                            )}

                            <button
                                disabled={loading || !bulkFile}
                                className="w-full py-5 hub-btn-purple text-white rounded-2xl text-lg font-black shadow-2xl flex items-center justify-center gap-3 active:scale-[0.98] transition-all disabled:opacity-50"
                            >
                                {loading ? <Loader2 className="animate-spin" /> : <><Zap size={22} /> LAUNCH MASTER CAMPAIGN</>}
                            </button>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}
