import React, { useState } from 'react';
import { categories } from '../categoriesData';
import PaymentModal from '../components/PaymentModal';

const CATEGORY_ICONS = {
    'Reforestation': '🌳',
    'Ocean Cleanup': '🏖️',
    'Wildlife Protection': '🦁',
    'Carbon Offset': '🌍',
    'Solar Energy': '☀️',
    'Clean Water': '💧',
};

const CATEGORY_ACCENTS = [
    { border: 'border-[#2E7D32]', glow: 'shadow-[#E8F5E9]', badge: 'bg-[#2E7D32]', tag: 'bg-[#E8F5E9] text-[#2E7D32]' },
    { border: 'border-[#0288D1]', glow: 'shadow-[#E1F5FE]', badge: 'bg-[#0288D1]', tag: 'bg-[#E1F5FE] text-[#0288D1]' },
    { border: 'border-[#FFA726]', glow: 'shadow-[#FFF3E0]', badge: 'bg-[#FFA726]', tag: 'bg-[#FFF3E0] text-[#FFA726]' },
    { border: 'border-[#26A69A]', glow: 'shadow-[#E0F2F1]', badge: 'bg-[#26A69A]', tag: 'bg-[#E0F2F1] text-[#26A69A]' },
    { border: 'border-[#66BB6A]', glow: 'shadow-[#F1F8E9]', badge: 'bg-[#66BB6A]', tag: 'bg-[#F1F8E9] text-[#66BB6A]' },
    { border: 'border-[#EF5350]', glow: 'shadow-[#FFEBEE]', badge: 'bg-[#EF5350]', tag: 'bg-[#FFEBEE] text-[#EF5350]' },
];

const STATS = [
    { label: 'Active Projects', value: '48', icon: '🌿', color: 'text-[#2E7D32]' },
    { label: 'Total Raised', value: '$2.4M', icon: '💰', color: 'text-[#0288D1]' },
    { label: 'Donors Worldwide', value: '12,400+', icon: '🌍', color: 'text-[#26A69A]' },
    { label: 'Trees Planted', value: '1.2M+', icon: '🌳', color: 'text-[#66BB6A]' },
];

const IMPACT_QUOTES = [
    '"Every dollar you donate plants roots for generations."',
    '"Nature doesn\'t need us. We need nature. Your donation matters."',
    '"Small acts, when multiplied, can transform the world."',
];

const calculateProgress = (raised, goal) => Math.min((raised / goal) * 100, 100).toFixed(1);

function DonationCard({ cat, accent, index, onDonate }) {
    const [isHovered, setIsHovered] = useState(false);
    const progress = calculateProgress(cat.raised, cat.goal);
    const progressNum = parseFloat(progress);
    const emoji = cat.emoji || CATEGORY_ICONS[cat.title] || '🌱';

    return (
        <div
            className={`bg-white rounded-3xl overflow-hidden border-2 transition-all duration-500 flex flex-col group cursor-pointer ${isHovered
                    ? `${accent.border} shadow-2xl ${accent.glow} -translate-y-2`
                    : 'border-transparent shadow-md hover:shadow-lg'
                }`}
            style={{ transform: isHovered ? 'translateY(-8px)' : 'translateY(0)' }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Image */}
            <div className="h-52 relative overflow-hidden">
                <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${cat.gradient || 'from-gray-900/80'} to-transparent`} />

                {/* Top badges */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                    <span className={`${accent.badge} text-white text-[11px] font-black px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse" />
                        LIVE PROJECT
                    </span>
                    <span className="bg-white/90 backdrop-blur text-gray-900 font-bold px-3 py-1.5 rounded-full text-[11px] shadow">
                        #{index + 1} Priority
                    </span>
                </div>

                {/* Emoji + Title overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-3xl">{emoji}</span>
                        <h2 className="text-xl font-black text-white">{cat.title}</h2>
                    </div>
                </div>
            </div>

            {/* Body */}
            <div className="p-6 flex-1 flex flex-col">
                <p className="text-gray-600 text-sm leading-relaxed mb-5">{cat.description}</p>

                {/* Impact stats row */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className={`${accent.tag} rounded-xl p-3 text-center`}>
                        <p className="font-black text-lg">{cat.donors}</p>
                        <p className="text-[10px] font-bold uppercase tracking-wider opacity-80">Donors</p>
                    </div>
                    <div className={`${accent.tag} rounded-xl p-3 text-center`}>
                        <p className="font-black text-lg">{progress}%</p>
                        <p className="text-[10px] font-bold uppercase tracking-wider opacity-80">Funded</p>
                    </div>
                </div>

                {/* Progress */}
                <div className="mb-5">
                    <div className="flex justify-between items-center text-sm mb-2">
                        <span className="font-bold text-gray-900">${cat.raised?.toLocaleString()}</span>
                        <span className="text-gray-400 text-xs">Goal: ${cat.goal?.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                        <div
                            className={`h-full rounded-full ${cat.color} transition-all duration-1000 ease-out relative overflow-hidden`}
                            style={{ width: `${progress}%` }}
                        >
                            <div className="absolute inset-0 bg-white/20 animate-pulse" />
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <button
                    id={`donate-btn-${cat.id}`}
                    onClick={() => onDonate(cat)}
                    className={`w-full py-3.5 rounded-2xl text-white font-black tracking-wide shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${cat.color} hover:shadow-xl hover:scale-[1.02] active:scale-95`}
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    Donate Now
                </button>
            </div>
        </div>
    );
}

export default function Donation() {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [activeFilter, setActiveFilter] = useState('all');
    const [quoteIndex] = useState(Math.floor(Math.random() * IMPACT_QUOTES.length));

    const handleDonateClick = (cat) => {
        setSelectedCategory(cat);
        setIsPaymentModalOpen(true);
    };

    const filters = ['all', ...new Set(categories.map(c => c.category || 'Nature'))];

    const filteredCategories = activeFilter === 'all'
        ? categories
        : categories.filter(c => (c.category || 'Nature') === activeFilter);

    return (
        <div className="min-h-screen bg-white pt-24 pb-20">

            {/* ─── Hero ─── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
                {/* <div className="relative bg-white rounded-3xl overflow-hidden py-16 px-8 md:px-16 shadow-sm border border-gray-100"> */}
                <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-gray-50  to-green-900 border border-gray-800 px-8 md:px-16 py-16">
                    
                    <div className="relative z-10 max-w-3xl">
                        <span className="inline-flex items-center gap-2 text-[#2E7D32] font-bold uppercase tracking-widest text-xs mb-4">
                            <span className="w-2 h-2 rounded-full bg-[#2E7D32] animate-pulse" />
                            Choose Your Impact
                        </span>
                        <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight leading-tight">
                            Fund the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E7D32] to-[#0288D1]">Future</span><br />of Our Planet
                        </h1>
                        <p className="text-gray-500 text-lg max-w-2xl leading-relaxed mb-8 font-medium">
                            Every donation is tracked with full transparency. Choose a cause you believe in — your impact is verified and reported in real time.
                        </p>
                        <p className="text-[#2E7D32] text-base font-semibold italic">{IMPACT_QUOTES[quoteIndex]}</p>
                    </div>

                    {/* Stats Row */}
                    <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
                        {STATS.map(s => (
                            <div key={s.label} className="bg-gray-50 border border-gray-100 rounded-2xl p-4 text-center">
                                <span className="text-2xl mb-1 block">{s.icon}</span>
                                <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                                <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mt-1">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ─── Filter Tabs ─── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
                <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
                    {['all', 'Urgent', 'Trending'].map(f => (
                        <button
                            key={f}
                            onClick={() => setActiveFilter(f)}
                            className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-bold transition-all border ${activeFilter === f
                                    ? 'bg-[#2E7D32] text-white border-[#2E7D32] shadow-md'
                                    : 'bg-white text-gray-600 border-gray-200 hover:border-[#C8E6C9] hover:text-[#2E7D32]'
                                }`}
                        >
                            {f === 'all' ? '🌍 All Causes' : f === 'Urgent' ? '🔴 Urgent' : '🔥 Trending'}
                        </button>
                    ))}
                </div>
            </div>

            {/* ─── Donation Grid ─── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map((cat, i) => (
                        <DonationCard
                            key={cat.id}
                            cat={cat}
                            index={i}
                            accent={CATEGORY_ACCENTS[i % CATEGORY_ACCENTS.length]}
                            onDonate={handleDonateClick}
                        />
                    ))}
                </div>

                {/* Trust Badges */}
                <div className="mt-16 bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
                    <p className="text-center text-gray-500 font-bold text-sm uppercase tracking-wider mb-6">Trusted & Verified By</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                        {[
                            { icon: '🔒', title: 'Razorpay Secured', desc: 'PCI-DSS compliant · Bank-grade TLS encryption on every transaction' },
                            { icon: '✅', title: '100% Transparency', desc: 'Every donation tracked on-chain and publicly reported' },
                            { icon: '🏛️', title: 'Legally Verified', desc: 'Registered with credentials verifiable via the Dashboard' },
                        ].map(b => (
                            <div key={b.title} className="flex flex-col items-center gap-2">
                                <span className="text-3xl">{b.icon}</span>
                                <p className="font-bold text-gray-900">{b.title}</p>
                                <p className="text-gray-400 text-sm">{b.desc}</p>
                            </div>
                        ))}
                    </div>

                    {/* Razorpay powered-by strip */}
                    <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-center gap-2">
                        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#072654">
                            <path d="M14.358.37L8.764 15.156l3.51.003L7.638 23.63l8.922-12.042-3.54-.003L17.628.37z"/>
                        </svg>
                        <span className="text-xs text-[#072654] font-bold uppercase tracking-widest">Payments Secured by Razorpay</span>
                    </div>
                </div>
            </div>

            {/* Payment Modal */}
            <PaymentModal
                isOpen={isPaymentModalOpen}
                onClose={() => setIsPaymentModalOpen(false)}
                category={selectedCategory}
            />
        </div>
    );
}