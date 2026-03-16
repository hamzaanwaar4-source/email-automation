import React, { useState } from 'react';
import { Bell, Menu, Search, Sun, Moon, X, Mail, FileText, TrendingUp, Activity } from 'lucide-react';
import { useTheme } from '../theme';

export function Topbar({ page, dark, setDark, sidebarOpen, setSidebar, notifs, setNotifs }) {
    const t = useTheme(dark);
    const [showPanel, setShowPanel] = useState(false);
    const unread = notifs?.filter(n => !n.read).length || 0;

    const labels = {
        dashboard: "Dashboard",
        email: "Email Automation",
        content: "Content Studio",
        competitor: "Market Intelligence",
        analytics: "Analytics",
        team: "Team Management",
        settings: "Settings",
        goals: "Goals & KPIs"
    };
    const label = labels[page] || "Dashboard";

    const markRead = (id) => setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    const clearAll = () => setNotifs(prev => prev.map(n => ({ ...n, read: true })));

    return (
        <header className={`${t.card} ${t.border} border-b sticky top-0 z-20 backdrop-blur-md bg-opacity-80`}>
            <div className="px-6 py-4 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <button onClick={() => setSidebar(!sidebarOpen)} className={`${t.hover} p-2.5 rounded-xl ${t.text} z-40 transition-transform active:scale-95`} aria-label="Toggle Sidebar">
                        <Menu size={22} />
                    </button>
                    <div className="min-w-0">
                        <h2 className={`text-xl md:text-2xl font-black bg-gradient-to-r ${dark ? 'from-white to-gray-400' : 'from-gray-900 to-gray-600'} bg-clip-text text-transparent truncate`}>
                            {label}
                        </h2>
                        <p className={`text-[10px] font-bold uppercase tracking-widest ${t.muted} opacity-70`}>System Active · {new Date().toLocaleTimeString()}</p>
                    </div>
                </div>
                <div className="flex items-center space-x-3">
                    <div className={`hidden md:flex items-center space-x-2 px-4 py-2 rounded-xl border ${t.border}`}>
                        <Search size={16} className={t.muted} />
                        <input placeholder="Search…" className={`bg-transparent text-sm focus:outline-none w-48 ${t.text}`} />
                    </div>
                    <div className="relative">
                        <button onClick={() => setShowPanel(!showPanel)} className={`${t.hover} p-2.5 rounded-xl relative ${t.text}`}>
                            <Bell size={20} />
                            {unread > 0 && <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 rounded-full text-white text-[10px] font-bold flex items-center justify-center">{unread}</span>}
                        </button>
                        {showPanel && (
                            <div className={`absolute right-0 top-12 w-96 ${t.card} ${t.border} border rounded-2xl shadow-2xl z-50`}>
                                <div className={`flex items-center justify-between p-4 border-b ${t.border}`}>
                                    <span className={`font-bold ${t.text}`}>Notifications</span>
                                    <div className="flex items-center space-x-2">
                                        <button onClick={clearAll} className="text-xs text-blue-500 hover:underline font-semibold">Mark all read</button>
                                        <button onClick={() => setShowPanel(false)} className={t.text}><X size={16} /></button>
                                    </div>
                                </div>
                                <div className="max-h-80 overflow-y-auto divide-y divide-gray-100 dark:divide-[#1E2433]">
                                    {notifs?.length === 0 && <div className={`p-8 text-center ${t.muted}`}>No new notifications</div>}
                                    {notifs?.map(n => (
                                        <div key={n.id} onClick={() => markRead(n.id)} className={`p-4 cursor-pointer ${t.hover} ${!n.read ? "bg-blue-50/40 dark:bg-blue-900/10" : ""}`}>
                                            <div className="flex items-start space-x-3">
                                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${n.type === "email" ? "bg-blue-100 dark:bg-blue-900/30" : n.type === "content" ? "bg-green-100 dark:bg-green-900/30" : n.type === "competitor" ? "bg-orange-100 dark:bg-orange-900/30" : "bg-purple-100 dark:bg-purple-900/30"}`}>
                                                    {n.type === "email" && <Mail size={16} className="text-blue-600" />}
                                                    {n.type === "content" && <FileText size={16} className="text-green-600" />}
                                                    {n.type === "competitor" && <TrendingUp size={16} className="text-orange-600" />}
                                                    {n.type === "system" && <Activity size={16} className="text-purple-600" />}
                                                </div>
                                                <div className="flex-1">
                                                    <p className={`text-sm font-medium ${t.text}`}>{n.message}</p>
                                                    <p className={`text-xs ${t.muted} mt-1`}>{n.time}</p>
                                                </div>
                                                {!n.read && <div className="w-2 h-2 bg-blue-500 rounded-full mt-1 flex-shrink-0" />}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                    <button onClick={() => setDark(!dark)} className={`${t.hover} p-2.5 rounded-xl ${t.text}`}>{dark ? <Sun size={20} /> : <Moon size={20} />}</button>
                </div>
            </div>
        </header>
    );
}
