import React from 'react';

/**
 * DonorCard — displays a single donor entry in a leaderboard or listing.
 */
export default function DonorCard({ rank, name, amount, avatar, color, isYou = false }) {
    return (
        <div className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${isYou ? 'bg-[#E8F5E9] border-[#C8E6C9]' : 'bg-white border-gray-100 hover:border-gray-200'}`}>
            <div className={`w-8 h-8 flex items-center justify-center font-black text-sm rounded-full shrink-0 ${
                rank === 1 ? 'bg-yellow-100 text-yellow-600' :
                rank === 2 ? 'bg-gray-100 text-gray-600' :
                rank === 3 ? 'bg-orange-100 text-orange-600' : 'bg-gray-50 text-gray-400'
            }`}>
                {rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank}
            </div>
            <div className={`w-10 h-10 ${color || 'bg-emerald-500'} rounded-full flex items-center justify-center font-bold text-white text-sm shrink-0`}>
                {avatar}
            </div>
            <div className="flex-1 min-w-0">
                <p className={`font-bold truncate ${isYou ? 'text-[#2E7D32]' : 'text-gray-900'}`}>{name}</p>
                {isYou && <p className="text-xs text-[#2E7D32] font-semibold">That's you! 🎉</p>}
            </div>
            <p className="font-black text-gray-900 shrink-0">{amount}</p>
        </div>
    );
}
