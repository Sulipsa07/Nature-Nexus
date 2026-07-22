import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ChatWidget() {
    const navigate = useNavigate();
    const [hovered, setHovered] = useState(false);
    // Mock unread count — replace with API call
    const unreadCount = 3;

    return (
        <div className="fixed bottom-6 right-6 z-[200] flex flex-col items-end gap-3">
            {/* Tooltip */}
            {hovered && (
                <div className="bg-white text-gray-900 border border-gray-100 text-sm font-semibold px-4 py-2 rounded-xl shadow-2xl animate-fade-in-down whitespace-nowrap">
                    💬 Community Chat
                    <div className="absolute bottom-[-6px] right-6 w-3 h-3 bg-white border-b border-r border-gray-100 rotate-45" />
                </div>
            )}

            {/* Floating Button */}
            <button
                id="chat-widget-btn"
                onClick={() => navigate('/chat')}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                className="relative w-16 h-16 bg-gradient-to-br from-[#2E7D32] to-[#0288D1] hover:from-[#1B5E20] hover:to-[#0277BD] text-white rounded-full shadow-2xl hover:shadow-[#2E7D32]/40 transition-all duration-300 transform hover:scale-110 active:scale-95 flex items-center justify-center group"
                aria-label="Open Community Chat"
            >
                {/* Pulse ring */}
                <span className="absolute inset-0 rounded-full bg-[#2E7D32] animate-ping opacity-20" />

                {/* Chat Icon */}
                <svg
                    className="w-7 h-7 transition-transform duration-300 group-hover:scale-110"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                    />
                </svg>

                {/* Unread Badge */}
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#EF5350] text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white shadow-lg">
                        {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                )}
            </button>
        </div>
    );
}
