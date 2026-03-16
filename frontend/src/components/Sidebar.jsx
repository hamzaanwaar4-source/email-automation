import React from 'react';
import {
    BarChart3, Mail, FileText, TrendingUp, Activity, Users, Settings, Target, Zap, X, ChevronRight
} from 'lucide-react';
import { useTheme } from '../theme';

export function Sidebar({ page, setPage, dark, open, setOpen, stats }) {
    const t = useTheme(dark);

    const NAV = [
        { id: "dashboard", icon: BarChart3, label: "Dashboard" },
        { id: "email", icon: Mail, label: "Email Automation", badge: stats?.summary?.unread_emails },
        { id: "content", icon: FileText, label: "Content Studio", badge: stats?.summary?.total_content },
        { id: "competitor", icon: TrendingUp, label: "Competitor Intelligence", badge: stats?.summary?.total_competitors },
        { id: "analytics", icon: Activity, label: "Analytics" },
        { id: "team", icon: Users, label: "Team" },
        { id: "settings", icon: Settings, label: "Settings" },
        { id: "goals", icon: Target, label: "Goals & KPIs" },
    ];

    return (
        <aside className={`fixed left-0 top-0 h-full ${t.sidebar} ${t.border} border-r z-50 flex flex-col transition-all duration-300 shadow-2xl ${open ? "w-72" : "w-0 -translate-x-full"}`}>
            <div className={`flex items-center justify-between p-6 border-b ${t.border} bg-white/[0.02]`}>
                <div className="flex items-center space-x-3 overflow-hidden">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/20 flex-shrink-0">
                        <Zap className="text-white fill-current" size={20} />
                    </div>
                    <div className={`${t.text} truncate`}>
                        <p className="text-lg font-black tracking-tight leading-tight">AI Suite</p>
                        <p className={`text-[9px] font-bold uppercase tracking-widest ${t.muted} opacity-60`}>Business Core</p>
                    </div>
                </div>
                <button onClick={() => setOpen(false)} className={`lg:hidden p-2 rounded-lg ${t.hover} ${t.text}`}><X size={18} /></button>
            </div>

            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                <p className={`text-xs font-bold uppercase tracking-widest px-3 py-2 ${t.muted}`}>Main Menu</p>
                {NAV.map(n => (
                    <button key={n.id} onClick={() => setPage(n.id)}
                        className={`w-full flex items-center justify-between px-3 py-3 rounded-xl transition-all text-sm font-medium ${page === n.id
                            ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg"
                            : `${t.hover} ${t.muted}`
                            }`}>
                        <div className="flex items-center space-x-3"><n.icon size={18} /><span>{n.label}</span></div>
                        {n.badge > 0 && <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${page === n.id ? "bg-white/20" : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"}`}>{n.badge}</span>}
                    </button>
                ))}
            </nav>

            <div className={`p-4 border-t ${t.border}`}>
                <div className={`flex items-center space-x-3 p-3 rounded-xl ${t.hover} cursor-pointer`}>
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-lg">AI</div>
                    <div className="flex-1 min-w-0">
                        <p className={`text-sm font-semibold truncate ${t.text}`}>AI Assistant</p>
                        <p className={`text-xs ${t.muted} truncate`}>velissa44@gmail.com</p>
                    </div>
                    <ChevronRight size={16} className={t.muted} />
                </div>
            </div>
        </aside>
    );
}
