import React, { useState, useEffect, useRef } from 'react';

// ─── Mock Data ────────────────────────────────────────────────────────────────
const GLOBAL_IMPACT = [
    { icon: '🌳', value: 1248390, label: 'Trees Planted', suffix: '', color: 'text-emerald-400', bg: 'bg-emerald-950/60 border-emerald-800/50' },
    { icon: '💰', value: 2450000, label: 'Total Funds Raised', prefix: '₹', suffix: '', color: 'text-teal-400', bg: 'bg-teal-950/60 border-teal-800/50' },
    { icon: '🌬️', value: 14200, label: 'Tonnes CO₂ Offset', suffix: ' tCO₂e', color: 'text-green-400', bg: 'bg-green-950/60 border-green-800/50' },
    { icon: '🗺️', value: 8422, label: 'Hectares Reforested', suffix: ' Ha', color: 'text-cyan-400', bg: 'bg-cyan-950/60 border-cyan-800/50' },
    { icon: '💧', value: 3200000, label: 'Litres Clean Water', suffix: 'L', color: 'text-blue-400', bg: 'bg-blue-950/60 border-blue-800/50' },
    { icon: '👥', value: 52109, label: 'Active Volunteers', suffix: '', color: 'text-amber-400', bg: 'bg-amber-950/60 border-amber-800/50' },
];

const MILESTONES = [
    { year: '2022', month: 'Mar', title: 'NatureNexus Founded', desc: 'Platform launched with 3 pilot reforestation projects in Western Ghats, India.', icon: '🚀', color: 'border-emerald-500 bg-emerald-500' },
    { year: '2022', month: 'Nov', title: '10,000 Trees Planted', desc: 'First major milestone — 10,000 saplings planted within 8 months of launch.', icon: '🌱', color: 'border-teal-500 bg-teal-500' },
    { year: '2023', month: 'Feb', title: 'Ocean Cleanup Launched', desc: 'Expanded to Pacific Coast cleanup operations, removing 2 tonnes of plastic in 30 days.', icon: '🏖️', color: 'border-blue-500 bg-blue-500' },
    { year: '2023', month: 'Aug', title: '100K Trees Milestone', desc: 'Crossed 100,000 trees planted. Recognized by Earth Council for ecological impact.', icon: '🏆', color: 'border-amber-500 bg-amber-500' },
    { year: '2024', month: 'Jan', title: '$1M Raised', desc: 'First platform to cross $1M in verified donations for reforestation with real-time tracking.', icon: '💰', color: 'border-green-500 bg-green-500' },
    { year: '2024', month: 'Jun', title: 'Wildlife Protection Added', desc: 'Partnered with 12 NGOs to protect 5 endangered species across 3 continents.', icon: '🦁', color: 'border-red-500 bg-red-500' },
    { year: '2025', month: 'Mar', title: '500K Trees Planted', desc: 'Half a million trees planted — equivalent to 200 football fields of forest restored.', icon: '🌳', color: 'border-emerald-500 bg-emerald-500' },
    { year: '2026', month: 'Apr', title: '1.2M+ Trees & Counting', desc: '12,847 active donors across 28 countries. The living archive grows daily.', icon: '🌏', color: 'border-teal-400 bg-teal-400', current: true },
];

const AWARDS = [
    { icon: '🏅', title: 'Earth Council Award', year: '2023', org: 'Earth Council International' },
    { icon: '🌿', title: 'Green Innovation Prize', year: '2023', org: 'UN Environment Programme' },
    { icon: '⭐', title: 'Top 10 GreenTech Startups', year: '2024', org: 'ClimateX Foundation' },
    { icon: '🌍', title: 'Carbon Accountability Badge', year: '2024', org: 'Global Carbon Registry' },
    { icon: '💎', title: 'Platinum Transparency Rating', year: '2025', org: 'NGO Accountability Alliance' },
    { icon: '🚀', title: 'Impact 100 Cohort', year: '2025', org: 'GreenScale Accelerator' },
];

const FINANCIAL_DATA = {
    totalRaised: 2450000,
    allocations: [
        { category: 'Direct Project Execution', percentage: 78, color: 'bg-emerald-500', amount: '₹19,11,000', icon: '🌱' },
        { category: 'Logistics & Supply Chain', percentage: 12, color: 'bg-teal-500', amount: '₹2,94,000', icon: '🚚' },
        { category: 'Third-Party Auditing', percentage: 5, color: 'bg-amber-500', amount: '₹1,22,500', icon: '✅' },
        { category: 'Platform Operations', percentage: 5, color: 'bg-blue-500', amount: '₹1,22,500', icon: '⚙️' },
    ],
};

const FIELD_REPORTS = [
    { id: 'FR-8892', project: 'Amazon Reforestation Sector 7', date: '2026-04-05', status: 'Verified Complete', auditor: 'EcoAudit Global', roi: '10,000 Saplings Planted', hash: '0x8f2a...392c', image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=400&auto=format&fit=crop' },
    { id: 'FR-8893', project: 'Pacific Coast Grid Sector C', date: '2026-03-28', status: 'Verified Complete', auditor: 'Marine Watch', roi: '5.2 Tonnes of Plastic Removed', hash: '0x3a1b...8821', image: 'https://images.unsplash.com/photo-1621451537084-482c73073e0f?q=80&w=400&auto=format&fit=crop' },
    { id: 'FR-8894', project: 'Borneo Wildlife Corridor', date: '2026-03-15', status: 'In Progress', auditor: 'WWF India', roi: '3 Orangutan Habitats Secured', hash: '0x9c4d...1a2e', image: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?q=80&w=400&auto=format&fit=crop' },
];

const TABS = ['Impact Overview', 'Fund Ledger', 'Field Reports', 'Milestones', 'Awards'];

// ─── Animated Counter ─────────────────────────────────────────────────────────
function AnimatedCounter({ target, prefix = '', suffix = '', duration = 2000 }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const started = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !started.current) {
                started.current = true;
                const start = Date.now();
                const tick = () => {
                    const elapsed = Date.now() - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    setCount(Math.floor(eased * target));
                    if (progress < 1) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            }
        }, { threshold: 0.3 });
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [target, duration]);

    const formatted = count >= 1000000
        ? (count / 1000000).toFixed(1) + 'M'
        : count >= 1000
            ? (count / 1000).toFixed(1) + 'K'
            : count.toLocaleString('en-IN');

    return <span ref={ref}>{prefix}{formatted}{suffix}</span>;
}

export default function EcoTrace() {
    const [activeTab, setActiveTab] = useState('Impact Overview');

    return (
        <div className="min-h-screen bg-gray-50 text-white pt-24 pb-20">

            {/* ── Hero ── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
                {/* <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-gray-900 via-emerald-950/40 to-gray-900 border border-gray-800 px-8 md:px-16 py-16"> */}
                <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-green-600  to-gray-800 border border-gray-800 px-8 md:px-16 py-16">
                    {/* Decorative glows */}
                    <div className="absolute top-0 left-1/3 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 max-w-3xl">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-4 py-1.5">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                <span className="text-emerald-400 font-bold text-xs uppercase tracking-widest">Live Planet Report</span>
                            </div>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tight leading-none">
                            Eco<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Trace</span>
                        </h1>
                        <p className="text-gray-300 text-xl font-medium mb-2">The Living Archive of Our Planet's Recovery.</p>
                        <p className="text-gray-400 text-base leading-relaxed max-w-2xl">
                            Every donation. Every tree. Every tonne of carbon. All verified, audited, and recorded in real time.
                            This is not a report — it's proof.
                        </p>
                    </div>

                    {/* Live ticker */}
                    <div className="relative z-10 mt-10 flex flex-wrap gap-4">
                        {['🌳 1,248 trees planted this week', '💰 ₹18,200 raised today', '🌍 28 countries active', '✅ 100% audited'].map(t => (
                            <span key={t} className="bg-gray-800/80 border border-gray-700 rounded-full px-4 py-2 text-sm font-semibold text-gray-300 backdrop-blur-sm">
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Animated Stats ── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {GLOBAL_IMPACT.map(s => (
                        <div key={s.label} className={`${s.bg} border rounded-2xl p-5 text-center hover:scale-105 transition-all cursor-default backdrop-blur-sm`}>
                            <span className="text-2xl block mb-2">{s.icon}</span>
                            <p className={`text-xl font-black ${s.color}`}>
                                <AnimatedCounter target={s.value} prefix={s.prefix || ''} suffix={s.suffix} />
                            </p>
                            <p className="text-gray-400 text-[11px] font-bold uppercase tracking-wider mt-1">{s.label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Tabs ── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                    {TABS.map(tab => (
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
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* ── IMPACT OVERVIEW ── */}
                {activeTab === 'Impact Overview' && (
                    <div className="space-y-8">
                        {/* ROI Calculator */}
                        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8">
                            <h2 className="text-2xl font-black text-white mb-2">What Your ₹100 Does</h2>
                            <p className="text-gray-400 text-sm mb-8 font-medium">Ecological ROI — financial input mapped to physical environmental returns.</p>
                            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                                <div className="bg-gray-800 border border-gray-700 text-white p-6 rounded-2xl text-center w-48">
                                    <p className="text-sm text-gray-400 font-bold uppercase tracking-widest mb-2">Your Input</p>
                                    <p className="text-4xl font-black text-emerald-400">₹100</p>
                                </div>
                                <div className="flex flex-col items-center gap-2">
                                    <svg className="w-8 h-8 text-emerald-500 rotate-90 md:rotate-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                    <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">Translates to</span>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { icon: '🌱', value: '50 Trees', label: 'Planted' },
                                        { icon: '🌬️', value: '1.2 tCO₂', label: 'Offset' },
                                        { icon: '💧', value: '800L', label: 'Clean Water' },
                                        { icon: '🐾', value: '0.5 Ha', label: 'Habitat' },
                                    ].map(r => (
                                        <div key={r.label} className="bg-emerald-950/60 border border-emerald-800/50 rounded-2xl p-4 text-center">
                                            <span className="text-2xl block mb-1">{r.icon}</span>
                                            <p className="font-black text-emerald-400 text-sm">{r.value}</p>
                                            <p className="text-emerald-500/70 text-[10px] font-bold uppercase">{r.label}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Awards Grid */}
                        <div>
                            <h2 className="text-2xl font-black text-white mb-6">Recognition & Awards</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                {AWARDS.map(a => (
                                    <div key={a.title} className="bg-gray-900 border border-gray-800 rounded-2xl p-5 flex items-center gap-4 hover:border-emerald-500/50 transition-all hover:-translate-y-1">
                                        <span className="text-4xl shrink-0">{a.icon}</span>
                                        <div>
                                            <p className="font-black text-white">{a.title}</p>
                                            <p className="text-emerald-400 text-xs font-bold">{a.org}</p>
                                            <p className="text-gray-500 text-xs mt-0.5">{a.year}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* ── FUND LEDGER ── */}
                {activeTab === 'Fund Ledger' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Distribution */}
                        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-black text-white">Fund Distribution</h2>
                                <span className="text-emerald-400 font-black">₹24.5L Total</span>
                            </div>
                            <div className="space-y-6">
                                {FINANCIAL_DATA.allocations.map(item => (
                                    <div key={item.category}>
                                        <div className="flex justify-between items-center mb-2">
                                            <div className="flex items-center gap-2">
                                                <span className="text-lg">{item.icon}</span>
                                                <div>
                                                    <p className="font-bold text-white text-sm">{item.category}</p>
                                                    <p className="text-xs text-gray-500">{item.amount}</p>
                                                </div>
                                            </div>
                                            <span className="font-black text-white">{item.percentage}%</span>
                                        </div>
                                        <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                                            <div className={`${item.color} h-3 rounded-full transition-all duration-1000 relative overflow-hidden`} style={{ width: `${item.percentage}%` }}>
                                                <div className="absolute inset-0 bg-white/20 animate-pulse" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Audit Receipts */}
                        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8">
                            <h2 className="text-xl font-black text-white mb-6">Recent Audit Receipts</h2>
                            <div className="space-y-3">
                                {[1, 2, 3, 4].map(num => (
                                    <div key={num} className="flex items-center justify-between p-4 bg-gray-800/60 rounded-2xl border border-gray-700 hover:border-emerald-500/50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                            </div>
                                            <div>
                                                <p className="font-bold text-white text-sm">Transfer to "Green Earth NGO"</p>
                                                <p className="font-mono text-xs text-gray-500">TXN-0x9F{Math.random().toString(16).slice(2, 6).toUpperCase()}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-emerald-400 text-sm">₹54,000</p>
                                            <button className="text-xs text-teal-400 hover:underline">View Ledger</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full mt-5 py-3 border border-gray-700 rounded-xl text-gray-400 font-bold hover:border-emerald-500/50 hover:text-emerald-400 transition-colors text-sm">
                                ↓ Download Complete CSV
                            </button>
                        </div>
                    </div>
                )}

                {/* ── FIELD REPORTS ── */}
                {activeTab === 'Field Reports' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {FIELD_REPORTS.map(report => (
                            <div key={report.id} className="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden group hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/5 hover:-translate-y-1 transition-all">
                                <div className="h-48 relative overflow-hidden">
                                    <img src={report.image} alt={report.project} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
                                    <div className="absolute top-3 right-3">
                                        <span className={`text-[11px] font-black px-3 py-1.5 rounded-full flex items-center gap-1.5 ${report.status === 'Verified Complete' ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'}`}>
                                            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                                            {report.status}
                                        </span>
                                    </div>
                                    <div className="absolute bottom-3 left-4">
                                        <p className="text-white font-bold text-xs opacity-60">#{report.id}</p>
                                    </div>
                                </div>
                                <div className="p-5">
                                    <h3 className="text-white font-black text-base mb-3">{report.project}</h3>
                                    <div className="grid grid-cols-2 gap-2 mb-4">
                                        <div className="bg-gray-800 border border-gray-700 p-2.5 rounded-xl">
                                            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Date</p>
                                            <p className="text-xs font-bold text-white mt-0.5">{report.date}</p>
                                        </div>
                                        <div className="bg-gray-800 border border-gray-700 p-2.5 rounded-xl">
                                            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Auditor</p>
                                            <p className="text-xs font-bold text-white mt-0.5">{report.auditor}</p>
                                        </div>
                                        <div className="col-span-2 bg-emerald-950/60 border border-emerald-800/50 p-2.5 rounded-xl">
                                            <p className="text-[10px] text-emerald-500 uppercase font-bold tracking-wider">Measured ROI</p>
                                            <p className="text-sm font-black text-emerald-400 mt-0.5">{report.roi}</p>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center text-xs">
                                        <span className="font-mono text-gray-600">{report.hash}</span>
                                        <button className="text-emerald-400 font-bold hover:underline">View Docs →</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* ── MILESTONES ── */}
                {activeTab === 'Milestones' && (
                    <div className="relative">
                        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 via-teal-500 to-gray-800" />
                        <div className="space-y-8 pl-16">
                            {MILESTONES.map((m, i) => (
                                <div key={i} className={`relative group ${m.current ? 'opacity-100' : ''}`}>
                                    <div className={`absolute -left-14 w-8 h-8 ${m.color} rounded-full flex items-center justify-center text-white text-sm shadow-lg ${m.current ? 'ring-4 ring-emerald-500/30' : ''}`}>
                                        {m.icon}
                                    </div>
                                    <div className={`bg-gray-900 border ${m.current ? 'border-emerald-500/50 shadow-lg shadow-emerald-500/10' : 'border-gray-800'} rounded-2xl p-5 hover:border-emerald-500/30 transition-all`}>
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="text-[11px] font-black text-gray-500 uppercase tracking-widest">{m.month} {m.year}</span>
                                            {m.current && <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">● Current</span>}
                                        </div>
                                        <h3 className="text-white font-black text-lg mb-1">{m.title}</h3>
                                        <p className="text-gray-400 text-sm font-medium">{m.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ── AWARDS ── */}
                {activeTab === 'Awards' && (
                    <div>
                        <div className="text-center mb-10">
                            <h2 className="text-3xl font-black text-white mb-3">Recognition & Certifications</h2>
                            <p className="text-gray-400 max-w-xl mx-auto font-medium">Independently verified and recognised by global environmental authorities and sustainability bodies.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {AWARDS.map(a => (
                                <div key={a.title} className="bg-gray-900 border border-gray-800 rounded-3xl p-8 text-center hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-2 transition-all group">
                                    <span className="text-6xl block mb-4 group-hover:scale-110 transition-transform">{a.icon}</span>
                                    <h3 className="text-white font-black text-xl mb-2">{a.title}</h3>
                                    <p className="text-emerald-400 text-sm font-bold">{a.org}</p>
                                    <p className="text-gray-500 text-xs mt-1 font-semibold">{a.year}</p>
                                    <div className="mt-4 h-1 w-16 mx-auto rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 group-hover:w-full transition-all duration-500" />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
