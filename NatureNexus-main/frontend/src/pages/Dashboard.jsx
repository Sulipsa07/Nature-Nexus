import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link, Navigate } from 'react-router-dom';
import { getMyDonations, getLeaderboard, getGlobalStats } from '../services/donationService';

const CATEGORY_ICONS = {
  'amazon': '🌳', 'forest': '🌲', 'ocean': '🏖️', 'wildlife': '🦁',
  'solar': '☀️', 'energy': '⚡', 'water': '💧', 'air': '🌬️',
};
function categoryIcon(name = '') {
  const lower = name.toLowerCase();
  for (const [k, v] of Object.entries(CATEGORY_ICONS)) if (lower.includes(k)) return v;
  return '🌿';
}

const ACHIEVEMENTS = [
  { id:1, icon:'🌱', title:'First Seed',     desc:'Made your first donation',       unlocked:true,  color:'bg-[#E8F5E9] border-[#C8E6C9]', badge:'bg-[#2E7D32]' },
  { id:2, icon:'🌿', title:'Green Heart',    desc:'Donated 3+ times',               unlocked:true,  color:'bg-[#E0F2F1] border-[#B2DFDB]', badge:'bg-[#26A69A]' },
  { id:3, icon:'🏆', title:'Top Giver',      desc:'In the top 10% of donors',       unlocked:true,  color:'bg-[#FFF3E0] border-[#FFE0B2]', badge:'bg-[#FFA726]' },
  { id:4, icon:'🌍', title:'Global Guardian',desc:'Funded projects on 3 continents', unlocked:false, color:'bg-gray-50 border-gray-200',     badge:'bg-gray-300' },
  { id:5, icon:'💬', title:'Community Voice',desc:'Posted 10+ community updates',   unlocked:false, color:'bg-gray-50 border-gray-200',     badge:'bg-gray-300' },
  { id:6, icon:'⚡', title:'Streak Master',  desc:'Donated 3 months in a row',      unlocked:false, color:'bg-gray-50 border-gray-200',     badge:'bg-gray-300' },
];

const TABS = ['Overview', 'My Donations', 'Achievements', 'Leaderboard'];

function StatCard({ icon, value, label, sub, color }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-3">
        <span className="text-2xl">{icon}</span>
        <div className={`w-2 h-8 rounded-full bg-gradient-to-b ${color}`} />
      </div>
      <p className="text-2xl font-black text-gray-900 mb-0.5">{value}</p>
      <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">{label}</p>
      {sub && <p className="text-[11px] text-[#2E7D32] font-semibold mt-1">{sub}</p>}
    </div>
  );
}

function LoadingRows() {
  return Array.from({ length: 3 }).map((_, i) => (
    <div key={i} className="flex items-center gap-4 p-5 animate-pulse">
      <div className="w-12 h-12 bg-gray-100 rounded-2xl" />
      <div className="flex-1 space-y-2">
        <div className="h-3 bg-gray-100 rounded w-1/2" />
        <div className="h-2 bg-gray-100 rounded w-1/3" />
      </div>
      <div className="w-16 h-4 bg-gray-100 rounded" />
    </div>
  ));
}

export default function Dashboard() {
  const user = useSelector(s => s.user);
  const [activeTab, setActiveTab] = useState('Overview');

  const [donations, setDonations] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user?.username) return;
    setLoading(true);
    Promise.all([getMyDonations(), getLeaderboard(), getGlobalStats()])
      .then(([dons, lb, st]) => {
        setDonations(dons || []);
        setLeaderboard(lb?.topDonors || []);
        setStats(st);
      })
      .catch(() => setError('Could not load dashboard data. Please refresh.'))
      .finally(() => setLoading(false));
  }, [user?.username]);

  if (!user?.username) return <Navigate to="/login" replace />;
  const isAdmin = user?.role === 'ADMIN' || user?.role === 'admin';
  if (isAdmin) return <Navigate to="/admin" replace />;

  const succeeded = donations.filter(d => d.status === 'SUCCEEDED');
  const totalDonated = succeeded.reduce((a, d) => a + Number(d.amount), 0);
  const unlockedCount = ACHIEVEMENTS.filter(a => a.unlocked).length;

  // Find user's rank in leaderboard
  const myRankIdx = leaderboard.findIndex(d => d.username === user.username);
  const myRank = myRankIdx >= 0 ? myRankIdx + 1 : '—';

  const kpiStats = [
    { label:'Total Donated',  value:`₹${totalDonated.toLocaleString('en-IN')}`, icon:'💰', color:'from-[#2E7D32] to-[#26A69A]', sub:stats ? `${stats.totalDonations} donations total` : '' },
    { label:'Projects Backed',value:`${new Set(succeeded.map(d=>d.categoryId)).size}`, icon:'🌍', color:'from-[#0288D1] to-[#0277BD]', sub:`${succeeded.length} completed` },
    { label:'Global Donors',  value:stats ? stats.totalDonors.toLocaleString('en-IN') : '—', icon:'🌳', color:'from-[#26A69A] to-[#00897B]', sub:'on the platform' },
    { label:'Total Raised',   value:stats ? `₹${Number(stats.totalRaised||0).toLocaleString('en-IN')}` : '—', icon:'🌬️', color:'from-[#9C27B0] to-[#7B1FA2]', sub:'platform-wide' },
  ];

  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero */}
        <div className="bg-white rounded-3xl p-8 mb-8 relative overflow-hidden shadow-sm border border-gray-100">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#E8F5E9] rounded-full -mr-24 -mt-24 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-20 h-20 bg-[#E8F5E9] text-[#2E7D32] rounded-2xl flex items-center justify-center text-4xl font-black shadow-sm shrink-0 border border-[#C8E6C9]">
              {user.username.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <p className="text-[#2E7D32] font-bold text-[10px] uppercase tracking-widest mb-1">Welcome back</p>
              <h1 className="text-3xl font-black text-gray-900 mb-1">{user.username}</h1>
              <p className="text-gray-500 text-sm">{user.email} · <span className="text-[#2E7D32] font-semibold">{user.role || 'Verified Donor'}</span></p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/donate" className="bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-bold px-6 py-3 rounded-2xl transition-all shadow-md flex items-center gap-2">🌱 Donate Now</Link>
              <Link to="/impact" className="bg-white hover:bg-gray-50 text-gray-700 font-bold px-6 py-3 rounded-2xl transition-all border border-gray-200 flex items-center gap-2">📊 EcoTrace</Link>
            </div>
          </div>
          {/* Tier progress */}
          <div className="relative z-10 mt-6 bg-gray-50 rounded-2xl p-4 border border-gray-100">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-[#2E7D32] font-bold">🏆 Top Giver Tier</span>
              <span className="text-gray-500 font-semibold">₹{totalDonated.toLocaleString('en-IN')} / ₹5,000</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="h-3 rounded-full bg-gradient-to-r from-[#2E7D32] to-[#26A69A] transition-all"
                style={{ width: `${Math.min((totalDonated / 5000) * 100, 100)}%` }} />
            </div>
            <p className="text-gray-500 text-xs mt-1.5 font-medium">
              ₹{Math.max(5000 - totalDonated, 0).toLocaleString('en-IN')} more to unlock <strong className="text-[#FFA726]">🌟 Platinum Guardian</strong>
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-600 rounded-2xl px-5 py-4 text-sm font-semibold">
            ⚠️ {error}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-1 scrollbar-none">
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                activeTab === tab ? 'bg-[#2E7D32] text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-[#C8E6C9] hover:text-[#2E7D32]'
              }`}>
              {tab}
            </button>
          ))}
        </div>

        {/* ── OVERVIEW ── */}
        {activeTab === 'Overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {kpiStats.map(s => <StatCard key={s.label} {...s} />)}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Donations */}
              <div className="bg-[#E8F5E9] border border-[#C8E6C9] rounded-3xl p-6 text-[#2E7D32]">
                <h2 className="font-black text-lg mb-1">Your Planet Impact</h2>
                <p className="text-xs font-semibold mb-4">Projects you've directly funded</p>
                {loading ? (
                  <div className="space-y-3">
                    {[1,2,3].map(i => <div key={i} className="h-14 bg-white/60 rounded-xl animate-pulse" />)}
                  </div>
                ) : succeeded.length === 0 ? (
                  <div className="bg-white rounded-xl p-4 text-center text-sm text-gray-500">
                    No confirmed donations yet. <Link to="/donate" className="text-[#2E7D32] font-bold">Donate now →</Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {succeeded.slice(0, 5).map(d => (
                      <div key={d.id} className="flex items-center gap-3 bg-white rounded-xl p-3 border border-[#C8E6C9] shadow-sm">
                        <span className="text-2xl">{categoryIcon(d.categoryName)}</span>
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-sm text-gray-800 truncate">{d.categoryName}</p>
                          <div className="w-full bg-[#E8F5E9] rounded-full h-1.5 mt-1.5">
                            <div className="bg-[#2E7D32] h-1.5 rounded-full" style={{ width: `${Math.min((Number(d.amount)/1000)*100,100)}%` }} />
                          </div>
                        </div>
                        <span className="text-[#2E7D32] font-black text-sm shrink-0">₹{Number(d.amount).toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Achievements preview */}
              <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-black text-gray-900">Achievements</h2>
                  <span className="text-xs font-bold text-[#2E7D32]">{unlockedCount}/{ACHIEVEMENTS.length} earned</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {ACHIEVEMENTS.map(a => (
                    <div key={a.id} className={`${a.color} border-2 rounded-2xl p-3 text-center ${!a.unlocked ? 'opacity-40 grayscale' : ''} transition-all hover:scale-105`}>
                      <span className="text-2xl block mb-1">{a.icon}</span>
                      <p className="text-[11px] font-black text-gray-900 leading-tight">{a.title}</p>
                      {a.unlocked && <span className={`inline-block w-2 h-2 rounded-full ${a.badge} mt-1`} />}
                    </div>
                  ))}
                </div>
                <button onClick={() => setActiveTab('Achievements')} className="w-full mt-4 text-sm font-bold text-[#2E7D32] hover:underline">
                  View all achievements →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── MY DONATIONS ── */}
        {activeTab === 'My Donations' && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-black text-gray-900 text-lg">Donation History</h2>
              <div className="text-right">
                <p className="text-2xl font-black text-[#2E7D32]">₹{totalDonated.toLocaleString('en-IN')}</p>
                <p className="text-xs text-gray-400 font-medium">total contributed</p>
              </div>
            </div>
            <div className="divide-y divide-gray-50">
              {loading ? (
                <LoadingRows />
              ) : donations.length === 0 ? (
                <div className="p-10 text-center text-gray-400">
                  <p className="text-4xl mb-3">🌱</p>
                  <p className="font-bold text-gray-700">No donations yet</p>
                  <p className="text-sm mt-1">Be the change — make your first donation today.</p>
                </div>
              ) : (
                donations.map(d => (
                  <div key={d.id} className="flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors">
                    <div className="w-12 h-12 bg-[#E8F5E9] rounded-2xl flex items-center justify-center text-2xl shrink-0">
                      {categoryIcon(d.categoryName)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-900 truncate">{d.categoryName}</p>
                      <p className="text-xs text-gray-400 font-medium">
                        {d.createdAt ? new Date(d.createdAt).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' }) : '—'}
                        {d.paymentMethod ? ` · via ${d.paymentMethod}` : ''}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-black text-gray-900">₹{Number(d.amount).toLocaleString('en-IN')}</p>
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                        d.status === 'SUCCEEDED' ? 'bg-[#E8F5E9] text-[#2E7D32]' :
                        d.status === 'FAILED'    ? 'bg-red-50 text-red-500' :
                        'bg-[#FFF3E0] text-[#FFA726]'
                      }`}>
                        {d.status === 'SUCCEEDED' ? '✓ Confirmed' : d.status === 'FAILED' ? '✗ Failed' : '⏳ Pending'}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="p-5 bg-gray-50 border-t border-gray-100">
              <Link to="/donate" className="w-full bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-md">
                🌱 Make Another Donation
              </Link>
            </div>
          </div>
        )}

        {/* ── ACHIEVEMENTS ── */}
        {activeTab === 'Achievements' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-[#FFF3E0] to-orange-50 border-2 border-[#FFE0B2] rounded-3xl p-6 flex items-center gap-4">
              <span className="text-4xl">🏆</span>
              <div>
                <p className="font-black text-gray-900 text-lg">You've earned {unlockedCount} achievements!</p>
                <p className="text-gray-500 text-sm">{ACHIEVEMENTS.length - unlockedCount} more to unlock — keep donating.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {ACHIEVEMENTS.map(a => (
                <div key={a.id} className={`${a.color} border-2 rounded-3xl p-6 transition-all ${a.unlocked ? 'hover:shadow-lg hover:-translate-y-1' : 'opacity-50 grayscale'}`}>
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-4xl">{a.icon}</span>
                    {a.unlocked
                      ? <span className={`${a.badge} text-white text-[11px] font-black px-3 py-1 rounded-full`}>EARNED</span>
                      : <span className="bg-gray-200 text-gray-500 text-[11px] font-bold px-3 py-1 rounded-full">LOCKED</span>
                    }
                  </div>
                  <h3 className="font-black text-gray-900 text-lg">{a.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">{a.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── LEADERBOARD ── */}
        {activeTab === 'Leaderboard' && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="bg-[#E8F5E9] p-6 border-b border-gray-100">
              <h2 className="font-black text-gray-900 text-xl">🏆 Top Donors Leaderboard</h2>
              <p className="text-[#2E7D32] text-sm font-semibold mt-1">Global ranking by total lifetime donations</p>
            </div>
            <div className="divide-y divide-gray-50">
              {loading ? (
                <LoadingRows />
              ) : leaderboard.length === 0 ? (
                <p className="p-8 text-center text-gray-400 font-medium">No leaderboard data yet.</p>
              ) : (
                leaderboard.map((l, i) => {
                  const rank = i + 1;
                  const isYou = l.username === user.username;
                  return (
                    <div key={l.username} className={`flex items-center gap-4 p-5 transition-colors ${isYou ? 'bg-[#E8F5E9] border-l-4 border-[#2E7D32]' : 'hover:bg-gray-50'}`}>
                      <div className={`w-8 h-8 flex items-center justify-center font-black text-sm rounded-full shrink-0 ${
                        rank===1 ? 'bg-[#F4A460] text-white' : rank===2 ? 'bg-gray-300 text-gray-700' : rank===3 ? 'bg-[#CD7F32] text-white' : 'bg-gray-100 text-gray-500'
                      }`}>
                        {rank===1?'🥇':rank===2?'🥈':rank===3?'🥉':rank}
                      </div>
                      <div className="w-10 h-10 bg-[#2E7D32] rounded-full flex items-center justify-center font-bold text-white shrink-0">
                        {l.username.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <p className={`font-bold ${isYou ? 'text-[#2E7D32]' : 'text-gray-900'}`}>
                          {isYou ? `You (${l.username})` : l.username}
                        </p>
                        {isYou && <p className="text-xs text-[#2E7D32] font-semibold">That's you! 🎉</p>}
                      </div>
                      <p className="font-black text-gray-900">₹{Number(l.totalAmount).toLocaleString('en-IN')}</p>
                    </div>
                  );
                })
              )}
            </div>
            <div className="p-5 bg-gray-50 border-t text-center">
              <p className="text-gray-500 text-sm">
                {myRank !== '—'
                  ? <>You're ranked <strong className="text-[#2E7D32]">#{myRank} globally</strong> · Donate more to climb up! 🚀</>
                  : 'Make your first donation to appear on the leaderboard! 🚀'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
