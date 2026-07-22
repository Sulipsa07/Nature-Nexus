import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Link } from 'react-router-dom';

// ─── Mock Data ────────────────────────────────────────────────────────────────
const GLOBAL_KPIS = [
    { label: 'Total Users', value: '12,847', change: '+142 today', icon: '👥', color: 'from-blue-500 to-cyan-500', glow: 'shadow-blue-500/20' },
    { label: 'Total Raised', value: '₹24.5L', change: '+₹18,200 today', icon: '💰', color: 'from-emerald-500 to-teal-500', glow: 'shadow-emerald-500/20' },
    { label: 'Active Projects', value: '48', change: '3 new this week', icon: '🌍', color: 'from-teal-500 to-cyan-500', glow: 'shadow-teal-500/20' },
    { label: 'Community Posts', value: '3,241', change: '+89 today', icon: '💬', color: 'from-violet-500 to-purple-500', glow: 'shadow-violet-500/20' },
];

const SERVICE_HEALTH = [
    { name: 'auth-service', port: 8081, status: 'RUNNING', latency: '12ms', uptime: '99.9%' },
    { name: 'community-service', port: 8082, status: 'RUNNING', latency: '24ms', uptime: '99.7%' },
    { name: 'chat-service', port: 8083, status: 'RUNNING', latency: '8ms', uptime: '99.8%' },
    { name: 'donation-service', port: 8084, status: 'RUNNING', latency: '31ms', uptime: '99.5%' },
    { name: 'api-gateway', port: 8080, status: 'RUNNING', latency: '5ms', uptime: '100%' },
];

const RECENT_USERS = [
    { id: 1, username: 'elena_r', email: 'elena@example.com', role: 'USER', joined: '2026-04-15', donations: 3, avatar: 'ER', color: 'bg-violet-500' },
    { id: 2, username: 'marcus_t', email: 'marcus@example.com', role: 'USER', joined: '2026-04-14', donations: 5, avatar: 'MT', color: 'bg-teal-500' },
    { id: 3, username: 'sarah_k', email: 'sarah@example.com', role: 'USER', joined: '2026-04-13', donations: 1, avatar: 'SK', color: 'bg-emerald-500' },
    { id: 4, username: 'priya_s', email: 'priya@example.com', role: 'USER', joined: '2026-04-12', donations: 0, avatar: 'PS', color: 'bg-rose-500' },
    { id: 5, username: 'admin1', email: 'admin@naturenexus.com', role: 'ADMIN', joined: '2026-01-01', donations: 12, avatar: 'A1', color: 'bg-amber-500' },
];

const RECENT_DONATIONS = [
    { id: 1, user: 'elena_r', category: 'Amazon Reforestation', amount: 1000, method: 'Card', status: 'SUCCEEDED', date: '2026-04-15 14:22' },
    { id: 2, user: 'marcus_t', category: 'Ocean Cleanup', amount: 500, method: 'UPI', status: 'SUCCEEDED', date: '2026-04-15 11:45' },
    { id: 3, user: 'new_donor', category: 'Wildlife Protection', amount: 250, method: 'GPay', status: 'PENDING', date: '2026-04-15 09:30' },
    { id: 4, user: 'james_w', category: 'Solar Energy', amount: 2000, method: 'Bank', status: 'SUCCEEDED', date: '2026-04-14 18:10' },
    { id: 5, user: 'sarah_k', category: 'Clean Water', amount: 750, method: 'PhonePe', status: 'SUCCEEDED', date: '2026-04-14 15:55' },
];

const FLAGGED_POSTS = [
    { id: 1, author: 'spamUser99', content: 'Buy cheap gems now!! Click here...', reason: 'Spam', time: '2 hours ago' },
    { id: 2, author: 'anon_xyz', content: 'This organization is a scam...', reason: 'Misinformation', time: '5 hours ago' },
];

const CATEGORY_TABS = ['Overview', 'Users', 'Donations', 'Community', 'System'];

const DONATION_CHART = [
    { month: 'Nov', amount: 180000 }, { month: 'Dec', amount: 240000 },
    { month: 'Jan', amount: 190000 }, { month: 'Feb', amount: 310000 },
    { month: 'Mar', amount: 280000 }, { month: 'Apr', amount: 420000 },
];
const MAX_AMT = Math.max(...DONATION_CHART.map(d => d.amount));

export default function AdminDashboard() {
    const user = useSelector(state => state.user);
    const [activeTab, setActiveTab] = useState('Overview');
    const [userRoleUpdates, setUserRoleUpdates] = useState({});

    if (!user?.username) return <Navigate to="/login" replace />;
    const isAdmin = user?.role === 'ADMIN' || user?.role === 'admin';
    if (!isAdmin) return <Navigate to="/dashboard" replace />;

    const handleRoleToggle = (userId, currentRole) => {
        setUserRoleUpdates(prev => ({
            ...prev,
            [userId]: currentRole === 'ADMIN' ? 'USER' : 'ADMIN',
        }));
    };

    return (
        <div className="min-h-screen bg-gray-950 text-white pt-24 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* ── Admin Header ── */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 bg-gray-900 border border-gray-800 p-6 rounded-3xl">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-center text-xl text-amber-400">⚡</div>
                            <div>
                                <h1 className="text-3xl font-black text-white leading-tight">Admin Control Center</h1>
                                <p className="text-gray-400 text-sm font-medium">NatureNexus Platform Management · {user.username}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="text-emerald-400 text-xs font-bold">All 5 services operational</span>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <Link to="/dashboard" className="bg-gray-800 border border-gray-700 hover:bg-gray-700 text-gray-300 font-bold px-5 py-2.5 rounded-xl transition-all text-sm">
                            My Profile
                        </Link>
                        <Link to="/impact" className="bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 font-bold px-5 py-2.5 rounded-xl transition-all text-sm flex items-center gap-2">
                            📊 EcoTrace
                        </Link>
                    </div>
                </div>

                {/* ── Tabs ── */}
                <div className="flex gap-2 mb-8 overflow-x-auto pb-1 scrollbar-none">
                    {CATEGORY_TABS.map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)}
                            className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                                activeTab === tab
                                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                                    : 'bg-gray-800/80 text-gray-400 border border-gray-700 hover:border-emerald-500/50 hover:text-emerald-400'
                            }`}>
                            {tab}
                        </button>
                    ))}
                </div>

                {/* ── OVERVIEW ── */}
                {activeTab === 'Overview' && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {GLOBAL_KPIS.map(kpi => (
                                <div key={kpi.label} className="bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-gray-700 transition-all group">
                                    <div className="flex items-start justify-between mb-3">
                                        <span className="text-2xl">{kpi.icon}</span>
                                        <span className="text-[11px] font-bold text-gray-500 bg-gray-800 px-2 py-0.5 rounded-full">{kpi.change}</span>
                                    </div>
                                    <p className="text-2xl font-black text-white mb-0.5">{kpi.value}</p>
                                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{kpi.label}</p>
                                    <div className={`mt-3 h-1 rounded-full bg-gradient-to-r ${kpi.color} opacity-60 group-hover:opacity-100 transition-opacity`} />
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Revenue Chart */}
                            <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-3xl p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <div>
                                        <h2 className="font-black text-white text-lg">Monthly Revenue</h2>
                                        <p className="text-gray-500 text-sm font-medium">Total donations processed per month</p>
                                    </div>
                                    <span className="text-emerald-400 font-black text-xl">₹24.5L</span>
                                </div>
                                <div className="flex items-end gap-2 h-40">
                                    {DONATION_CHART.map((d, i) => {
                                        const h = (d.amount / MAX_AMT) * 100;
                                        return (
                                            <div key={d.month} className="flex-1 flex flex-col items-center gap-1 group">
                                                <div className="w-full relative" style={{ height: `${h}%` }}>
                                                    <div className={`w-full h-full rounded-t-lg transition-all ${i === DONATION_CHART.length - 1 ? 'bg-gradient-to-t from-emerald-600 to-teal-400' : 'bg-gray-700 group-hover:bg-gray-600'}`} />
                                                </div>
                                                <span className="text-[10px] font-bold text-gray-500 uppercase">{d.month}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Quick Stats */}
                            <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 space-y-4">
                                <h2 className="font-black text-white text-lg">Platform Snapshot</h2>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { label: 'Donors', value: '8,412', color: 'bg-emerald-950/60 border-emerald-800/50 text-emerald-400' },
                                        { label: 'Projects', value: '48', color: 'bg-teal-950/60 border-teal-800/50 text-teal-400' },
                                        { label: 'Posts', value: '3,241', color: 'bg-violet-950/60 border-violet-800/50 text-violet-400' },
                                        { label: 'Messages', value: '14.2K', color: 'bg-blue-950/60 border-blue-800/50 text-blue-400' },
                                    ].map(s => (
                                        <div key={s.label} className={`${s.color} border rounded-xl p-3 text-center`}>
                                            <p className="font-black text-lg">{s.value}</p>
                                            <p className="text-[10px] font-bold uppercase tracking-wide opacity-70">{s.label}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="bg-amber-950/40 border border-amber-800/50 rounded-xl p-4">
                                    <p className="text-amber-400 font-bold text-xs uppercase tracking-wider mb-1">⚠ Needs Attention</p>
                                    <p className="text-white font-semibold text-sm">{FLAGGED_POSTS.length} community posts flagged</p>
                                    <button onClick={() => setActiveTab('Community')} className="text-amber-400 font-bold text-xs hover:underline mt-1">Review now →</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* ── USERS ── */}
                {activeTab === 'Users' && (
                    <div className="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden">
                        <div className="p-6 border-b border-gray-800 flex items-center justify-between">
                            <h2 className="font-black text-white text-lg">User Management</h2>
                            <input placeholder="Search users..." className="bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-emerald-500 w-48 transition-all" />
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-[11px] font-black text-gray-500 uppercase tracking-wider border-b border-gray-800 bg-gray-800/50">
                                        <th className="px-6 py-3">User</th>
                                        <th className="px-6 py-3">Email</th>
                                        <th className="px-6 py-3">Role</th>
                                        <th className="px-6 py-3">Joined</th>
                                        <th className="px-6 py-3">Donations</th>
                                        <th className="text-right px-6 py-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-800">
                                    {RECENT_USERS.map(u => {
                                        const currentRole = userRoleUpdates[u.id] || u.role;
                                        return (
                                            <tr key={u.id} className="hover:bg-gray-800/50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className={`w-9 h-9 ${u.color} rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0`}>{u.avatar}</div>
                                                        <span className="font-bold text-white text-sm">{u.username}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-400 font-medium">{u.email}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`text-[11px] font-black px-2.5 py-1 rounded-full ${currentRole === 'ADMIN' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' : 'bg-gray-800 text-gray-400 border border-gray-700'}`}>
                                                        {currentRole}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-400 font-medium">{u.joined}</td>
                                                <td className="px-6 py-4 text-sm text-emerald-400 font-bold">{u.donations}</td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <button onClick={() => handleRoleToggle(u.id, currentRole)} className="text-xs font-bold text-amber-400 hover:text-amber-300 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 px-3 py-1.5 rounded-lg transition-colors">
                                                            {currentRole === 'ADMIN' ? 'Revoke Admin' : 'Make Admin'}
                                                        </button>
                                                        <button className="text-xs font-bold text-red-400 hover:text-red-300 bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 px-3 py-1.5 rounded-lg transition-colors">Suspend</button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* ── DONATIONS ── */}
                {activeTab === 'Donations' && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-3 gap-4">
                            {[
                                { label: 'Succeeded Today', value: '₹32,450', color: 'text-emerald-400', bg: 'bg-emerald-950/60 border-emerald-800/50' },
                                { label: 'Pending', value: '₹5,200', color: 'text-amber-400', bg: 'bg-amber-950/60 border-amber-800/50' },
                                { label: 'Failed', value: '₹800', color: 'text-red-400', bg: 'bg-red-950/60 border-red-800/50' },
                            ].map(s => (
                                <div key={s.label} className={`${s.bg} border rounded-2xl p-5 text-center`}>
                                    <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                                    <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mt-1">{s.label}</p>
                                </div>
                            ))}
                        </div>
                        <div className="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden">
                            <div className="p-6 border-b border-gray-800">
                                <h2 className="font-black text-white text-lg">Recent Transactions</h2>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="text-[11px] font-black text-gray-500 uppercase tracking-wider border-b border-gray-800 bg-gray-800/50">
                                            <th className="px-6 py-3">Donor</th>
                                            <th className="px-6 py-3">Category</th>
                                            <th className="px-6 py-3">Amount</th>
                                            <th className="px-6 py-3">Method</th>
                                            <th className="px-6 py-3">Status</th>
                                            <th className="px-6 py-3">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-800">
                                        {RECENT_DONATIONS.map(d => (
                                            <tr key={d.id} className="hover:bg-gray-800/50 transition-colors">
                                                <td className="px-6 py-4 text-sm font-bold text-white">@{d.user}</td>
                                                <td className="px-6 py-4 text-sm text-gray-400 font-medium">{d.category}</td>
                                                <td className="px-6 py-4 text-sm font-black text-emerald-400">₹{d.amount}</td>
                                                <td className="px-6 py-4 text-sm text-gray-400 font-medium">{d.method}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`text-[11px] font-black px-2.5 py-1 rounded-full ${d.status === 'SUCCEEDED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'}`}>
                                                        {d.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-xs text-gray-500">{d.date}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {/* ── COMMUNITY ── */}
                {activeTab === 'Community' && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-3 gap-4">
                            {[
                                { label: 'Total Posts', value: '3,241', color: 'text-violet-400', bg: 'bg-violet-950/60 border-violet-800/50' },
                                { label: 'Comments Today', value: '412', color: 'text-blue-400', bg: 'bg-blue-950/60 border-blue-800/50' },
                                { label: 'Flagged Posts', value: String(FLAGGED_POSTS.length), color: 'text-red-400', bg: 'bg-red-950/60 border-red-800/50' },
                            ].map(s => (
                                <div key={s.label} className={`${s.bg} border rounded-2xl p-5 text-center`}>
                                    <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                                    <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mt-1">{s.label}</p>
                                </div>
                            ))}
                        </div>
                        <div className="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden">
                            <div className="p-6 border-b border-gray-800 flex items-center gap-3">
                                <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                                <h2 className="font-black text-white text-lg">Flagged Posts — Requires Review</h2>
                            </div>
                            <div className="divide-y divide-gray-800">
                                {FLAGGED_POSTS.map(post => (
                                    <div key={post.id} className="p-6 flex items-start gap-4 hover:bg-gray-800/50 transition-colors">
                                        <div className="w-10 h-10 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl flex items-center justify-center text-lg shrink-0">⚠</div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <p className="font-bold text-white text-sm">@{post.author}</p>
                                                <span className="text-[11px] font-black bg-red-500/10 text-red-400 border border-red-500/30 px-2 py-0.5 rounded-full">{post.reason}</span>
                                                <span className="text-gray-500 text-xs">{post.time}</span>
                                            </div>
                                            <p className="text-gray-400 text-sm font-medium">{post.content}</p>
                                        </div>
                                        <div className="flex gap-2 shrink-0">
                                            <button className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 px-3 py-1.5 rounded-lg transition-colors">Approve</button>
                                            <button className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 px-3 py-1.5 rounded-lg transition-colors">Remove</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* ── SYSTEM ── */}
                {activeTab === 'System' && (
                    <div className="space-y-6">
                        <div className="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden">
                            <div className="p-6 border-b border-gray-800 flex items-baseline justify-between">
                                <div>
                                    <h2 className="font-black text-white text-lg">Microservice Health Monitor</h2>
                                    <p className="text-gray-500 text-sm mt-0.5 font-medium">Real-time status of all backend services</p>
                                </div>
                                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full">All Systems Normal</span>
                            </div>
                            <div className="divide-y divide-gray-800">
                                {SERVICE_HEALTH.map(s => (
                                    <div key={s.name} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-800/50 transition-colors">
                                        <span className="w-3 h-3 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
                                        <div className="flex-1">
                                            <p className="font-mono font-bold text-white text-sm">{s.name}</p>
                                            <p className="text-gray-500 text-xs font-medium">Port :{s.port}</p>
                                        </div>
                                        <div className="flex gap-6 text-center">
                                            <div>
                                                <p className="text-emerald-400 font-black text-sm">{s.latency}</p>
                                                <p className="text-gray-500 text-[10px] uppercase font-bold">Latency</p>
                                            </div>
                                            <div>
                                                <p className="text-white font-black text-sm">{s.uptime}</p>
                                                <p className="text-gray-500 text-[10px] uppercase font-bold">Uptime</p>
                                            </div>
                                            <div>
                                                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[11px] font-black px-2.5 py-1 rounded-full">{s.status}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6">
                                <h3 className="font-black text-white text-lg mb-4">Database Status</h3>
                                {['naturenexus_auth', 'naturenexus_community', 'naturenexus_chat', 'naturenexus_donation'].map(db => (
                                    <div key={db} className="flex items-center justify-between py-2.5 border-b border-gray-800 last:border-0">
                                        <code className="text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded text-sm font-mono">{db}</code>
                                        <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">● CONNECTED</span>
                                    </div>
                                ))}
                            </div>
                            <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6">
                                <h3 className="font-black text-white text-lg mb-4">Danger Zone</h3>
                                <div className="space-y-3">
                                    {[
                                        { label: 'Clear Cache (All Services)', color: 'text-amber-400 bg-amber-500/10 border-amber-500/30 hover:bg-amber-500/20' },
                                        { label: 'Restart All Services', color: 'text-orange-400 bg-orange-500/10 border-orange-500/30 hover:bg-orange-500/20' },
                                        { label: 'Export Full Database', color: 'text-blue-400 bg-blue-500/10 border-blue-500/30 hover:bg-blue-500/20' },
                                    ].map(a => (
                                        <button key={a.label} className={`w-full text-sm font-bold ${a.color} py-3 rounded-xl border transition-colors`}>
                                            {a.label}
                                        </button>
                                    ))}
                                    <button className="w-full text-sm font-bold text-red-400 bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 py-3 rounded-xl transition-colors">
                                        ⚠ Maintenance Mode
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
