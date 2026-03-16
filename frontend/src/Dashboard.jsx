import React, { useState, useEffect, useCallback } from 'react';
import { useTheme } from './theme';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { Toast } from './components/Toast';
import { PageDashboard } from './pages/PageDashboard';
import { PageEmail } from './pages/PageEmail';
import { PageContent } from './pages/PageContent';
import { PageCompetitor } from './pages/PageCompetitor';
import { PageTeam } from './pages/PageTeam';
import { PageAnalytics } from './pages/PageAnalytics';
import { PageSettings } from './pages/PageSettings';
import { PageGoals } from './pages/PageGoals';
import { Loader2 } from 'lucide-react';

const API_BASE = '/api';

const Dashboard = () => {
    const [dark, setDark] = useState(false);
    const [page, setPage] = useState('dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [loading, setLoading] = useState(true);
    const [toastMsg, setToastMsg] = useState("");

    // --- STATE ---
    const [stats, setStats] = useState(null);
    const [emails, setEmails] = useState([]);
    const [content, setContent] = useState([]);
    const [competitors, setCompetitors] = useState([]);
    const [teamActivity, setTeamActivity] = useState([]);
    const [notifs, setNotifs] = useState([]);
    const [generating, setGenerating] = useState(false);

    const toast = (m) => setToastMsg(m);

    useEffect(() => {
        fetchDashboardData();
        const interval = setInterval(fetchDashboardData, 60000);
        return () => clearInterval(interval);
    }, []);

    const fetchDashboardData = useCallback(async () => {
        try {
            const [statsRes, emailsRes, contentRes, competitorRes, activityRes] = await Promise.all([
                fetch(`${API_BASE}/dashboard/stats/`),
                fetch(`${API_BASE}/dashboard/emails/`),
                fetch(`${API_BASE}/dashboard/content/`),
                fetch(`${API_BASE}/dashboard/competitors/`),
                fetch(`${API_BASE}/teams/activity/`),
            ]);

            const [statsData, emailsData, contentData, competitorData, activityData] = await Promise.all([
                statsRes.json(),
                emailsRes.json(),
                contentRes.json(),
                competitorRes.json(),
                activityRes.json(),
            ]);

            setStats(statsData);
            setEmails(emailsData);
            setContent(contentData);
            setCompetitors(competitorData);
            setTeamActivity(activityData);

            // Generate Notifs
            const n = [];
            if (statsData.summary.unread_emails > 0) {
                n.push({ id: 1, type: 'email', message: `${statsData.summary.unread_emails} unread emails requiring attention`, time: 'Now', read: false });
            }
            if (statsData.summary.total_drafts > statsData.summary.approved_drafts) {
                n.push({ id: 2, type: 'email', message: 'New AI drafts ready for review', time: '10m ago', read: false });
            }
            setNotifs(n);

        } catch (err) {
            console.error('Failed to fetch dashboard data:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    // --- HANDLERS ---
    const handleFetchEmails = async () => {
        try { toast("Fetching emails..."); await fetch(`${API_BASE}/email/fetch/`); fetchDashboardData(); toast("Inbox updated!"); } catch (err) { toast("Failed to fetch emails"); }
    };

    const handleGenerateDraft = async (id) => {
        try { toast("Generating AI draft..."); await fetch(`${API_BASE}/email/draft/${id}/`, { method: 'POST' }); fetchDashboardData(); toast("Draft ready!"); } catch (err) { toast("Drafting failed"); }
    };

    const handleGenerateContent = async (topic, type) => {
        try {
            setGenerating(true);
            await fetch(`${API_BASE}/content/generate/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ topic, type, platform: 'LinkedIn' })
            });
            fetchDashboardData();
            toast("Content generated successfully!");
        } catch (err) { toast("Generation failed"); } finally { setGenerating(false); }
    };

    const handleAnalyzeCompetitor = async (url) => {
        try { toast("Analyzing competitor..."); await fetch(`${API_BASE}/competitor/analyze/?url=${encodeURIComponent(url)}`); fetchDashboardData(); toast("Analysis complete!"); } catch (err) { toast("Analysis failed"); }
    };

    const t = useTheme(dark);

    if (loading) return (
        <div className={`min-h-screen ${t.bg} flex flex-col items-center justify-center`}>
            <Loader2 className="animate-spin text-blue-500 mb-4" size={48} />
            <p className={`text-sm font-bold uppercase tracking-widest ${t.muted}`}>Initializing Suite...</p>
        </div>
    );

    return (
        <div className={`min-h-screen ${t.bg} ${t.text} transition-colors duration-300 font-sans selection:bg-blue-500/30`}>
            <Sidebar page={page} setPage={setPage} dark={dark} open={sidebarOpen} setOpen={setSidebarOpen} stats={stats} />

            <div className={`transition-all duration-300 ${sidebarOpen ? 'ml-72' : 'ml-0'}`}>
                <Topbar page={page} dark={dark} setDark={setDark} sidebarOpen={sidebarOpen} setSidebar={setSidebarOpen} notifs={notifs} setNotifs={setNotifs} />

                <main className="p-6 md:p-10 max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-2 duration-700">
                    {page === 'dashboard' && <PageDashboard dark={dark} stats={stats} activity={teamActivity} />}
                    {page === 'email' && <PageEmail dark={dark} emails={emails} onFetch={handleFetchEmails} onDraft={handleGenerateDraft} stats={stats} />}
                    {page === 'content' && <PageContent dark={dark} content={content} onGenerate={handleGenerateContent} generating={generating} />}
                    {page === 'competitor' && <PageCompetitor dark={dark} competitors={competitors} stats={stats} onAnalyze={handleAnalyzeCompetitor} />}
                    {page === 'team' && <PageTeam dark={dark} toast={toast} />}
                    {page === 'analytics' && <PageAnalytics dark={dark} stats={stats} />}
                    {page === 'settings' && <PageSettings dark={dark} setDark={setDark} />}
                    {page === 'goals' && <PageGoals dark={dark} stats={stats} />}
                </main>
            </div>

            <Toast msg={toastMsg} onClose={() => setToastMsg("")} dark={dark} />
        </div>
    );
};

export default Dashboard;
