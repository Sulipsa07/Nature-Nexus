import React, { useState, useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

// ─── Mock Data ────────────────────────────────────────────────────────────────
const AVATAR_COLORS = [
    'bg-[#2E7D32]', 'bg-[#26A69A]', 'bg-[#0288D1]',
    'bg-[#66BB6A]', 'bg-[#FFA726]', 'bg-[#EF5350]', 'bg-[#AB47BC]',
];

const MOCK_USERS = [
    { id: 1, name: 'Elena Rodriguez', username: 'elena_r', initials: 'ER', color: 'bg-[#AB47BC]', role: 'Top Donor', online: true, unread: 2,
        messages: [
            { id: 1, from: 'them', text: 'Hey! Great to see you in the community!', time: '10:30 AM' },
            { id: 2, from: 'them', text: 'Have you checked the new Amazon reforestation updates?', time: '10:31 AM' },
            { id: 3, from: 'me', text: 'Yes! So exciting. I just donated to that project!', time: '10:35 AM' },
        ]
    },
    { id: 2, name: 'Marcus Thompson', username: 'marcus_t', initials: 'MT', color: 'bg-[#26A69A]', role: 'Verified Donor', online: true, unread: 1,
        messages: [
            { id: 1, from: 'them', text: 'Did you see the carbon offset numbers this quarter?', time: 'Yesterday' },
            { id: 2, from: 'me', text: '14,200 tonnes! Incredible work by everyone 🌿', time: 'Yesterday' },
            { id: 3, from: 'them', text: 'We should do more awareness campaigns', time: '9:00 AM' },
        ]
    },
    { id: 3, name: 'Sarah Kim', username: 'sarah_k', initials: 'SK', color: 'bg-[#2E7D32]', role: 'Active Donor', online: false, unread: 0,
        messages: [
            { id: 1, from: 'me', text: 'Hi Sarah, welcome to NatureNexus!', time: '2 days ago' },
            { id: 2, from: 'them', text: 'Thanks! I am so glad I found this community 🌱', time: '2 days ago' },
        ]
    },
    { id: 4, name: 'David Lee', username: 'david_l', initials: 'DL', color: 'bg-[#0288D1]', role: 'Project Leader', online: true, unread: 0,
        messages: [
            { id: 1, from: 'them', text: 'Beach cleanup is set for this Saturday!', time: '1 day ago' },
            { id: 2, from: 'me', text: "I'll be there! How many volunteers do we have so far?", time: '1 day ago' },
            { id: 3, from: 'them', text: 'About 45 confirmed. Any friends you can bring?', time: '1 day ago' },
        ]
    },
    { id: 5, name: 'Priya Sharma', username: 'priya_s', initials: 'PS', color: 'bg-[#EF5350]', role: 'New Member', online: false, unread: 0,
        messages: []
    },
    { id: 6, name: 'James Wilson', username: 'james_w', initials: 'JW', color: 'bg-[#FFA726]', role: 'Volunteer', online: true, unread: 0,
        messages: [
            { id: 1, from: 'them', text: 'The Santa Monica event went amazing!', time: '3 days ago' },
        ]
    },
];

function Avatar({ initials, color, size = 'md', online }) {
    const sizeMap = { sm: 'w-9 h-9 text-sm', md: 'w-11 h-11 text-base', lg: 'w-14 h-14 text-xl' };
    return (
        <div className="relative shrink-0">
            <div className={`${sizeMap[size]} ${color} rounded-full flex items-center justify-center font-bold text-white shadow-sm`}>
                {initials}
            </div>
            {online !== undefined && (
                <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${online ? 'bg-[#2E7D32]' : 'bg-gray-300'}`} />
            )}
        </div>
    );
}

function formatMessage(text) {
    return text.length > 48 ? text.slice(0, 48) + '…' : text;
}

export default function Chat() {
    const currentUser = useSelector(state => state.user);
    const navigate = useNavigate();
    const isLoggedIn = !!currentUser?.username;

    const [users, setUsers] = useState(MOCK_USERS);
    const [selectedUser, setSelectedUser] = useState(MOCK_USERS[0]);
    const [messageText, setMessageText] = useState('');
    const [userSearch, setUserSearch] = useState('');
    const [isMobileListOpen, setIsMobileListOpen] = useState(true);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => { scrollToBottom(); }, [selectedUser?.messages]);

    const handleSelectUser = (user) => {
        // Clear unread when opening chat
        setUsers(prev => prev.map(u => u.id === user.id ? { ...u, unread: 0 } : u));
        setSelectedUser(user);
        setIsMobileListOpen(false);
        setTimeout(() => inputRef.current?.focus(), 100);
    };

    const handleSend = (e) => {
        e.preventDefault();
        if (!messageText.trim() || !isLoggedIn) return;
        const newMsg = { id: Date.now(), from: 'me', text: messageText.trim(), time: 'Just now' };
        setUsers(prev => prev.map(u =>
            u.id === selectedUser.id ? { ...u, messages: [...u.messages, newMsg] } : u
        ));
        setSelectedUser(prev => ({ ...prev, messages: [...prev.messages, newMsg] }));
        setMessageText('');
    };

    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
        u.username.toLowerCase().includes(userSearch.toLowerCase())
    );

    const totalUnread = users.reduce((a, u) => a + u.unread, 0);
    const currentMessages = (users.find(u => u.id === selectedUser?.id) || selectedUser)?.messages || [];

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f0fdf4] to-[#f0f9ff] pt-20">
                <div className="text-center max-w-md mx-auto px-4">
                    <div className="w-20 h-20 bg-[#E8F5E9] rounded-2xl flex items-center justify-center mx-auto mb-6">
                        <svg className="w-10 h-10 text-[#2E7D32]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-black text-gray-900 mb-3">Community Chat</h2>
                    <p className="text-gray-500 mb-6">Sign in to start chatting with the NatureNexus community members.</p>
                    <Link to="/login" className="inline-block bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all">
                        Login / Signup
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 top-0 z-40 bg-gray-100 flex" style={{ paddingTop: '0' }}>
            {/* Full-screen chat layout — own header */}
            <div className="flex w-full h-full">

                {/* ─── Left Sidebar: User List ─── */}
                <div className={`${isMobileListOpen ? 'flex' : 'hidden'} md:flex flex-col w-full md:w-80 lg:w-96 bg-white border-r border-gray-200 shrink-0`}>
                    {/* Sidebar Header */}
                    <div className="bg-white border-b border-gray-100 p-5 shrink-0">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-gray-600 transition-colors p-1">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                                </button>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h2 className="text-gray-900 font-black text-lg">Messages</h2>
                                        {totalUnread > 0 && (
                                            <span className="bg-[#EF5350] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                                                {totalUnread}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-[#2E7D32] text-xs font-semibold">NatureNexus Community</p>
                                </div>
                            </div>
                            <div className="w-10 h-10 bg-[#E8F5E9] rounded-full flex items-center justify-center text-[#2E7D32] border border-[#C8E6C9] font-bold text-lg shadow-sm">
                                {currentUser.username?.charAt(0).toUpperCase()}
                            </div>
                        </div>

                        {/* Search Users */}
                        <div className="relative">
                            <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input
                                id="user-search-input"
                                type="text"
                                value={userSearch}
                                onChange={e => setUserSearch(e.target.value)}
                                placeholder="Search users..."
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-4 py-2.5 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#0288D1]"
                            />
                        </div>
                    </div>

                    {/* Online Users Quick Bar */}
                    <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/50 shrink-0">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Online Now</p>
                        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                            {users.filter(u => u.online).map(u => (
                                <button key={u.id} onClick={() => handleSelectUser(u)} className="flex flex-col items-center gap-1 shrink-0">
                                    <Avatar initials={u.initials} color={u.color} size="sm" online={true} />
                                    <span className="text-[10px] text-gray-500 font-medium w-10 text-center truncate">{u.name.split(' ')[0]}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* User List */}
                    <div className="flex-1 overflow-y-auto">
                        {filteredUsers.length === 0 ? (
                            <div className="text-center py-12 px-4">
                                <p className="text-gray-400 text-sm">No users found</p>
                            </div>
                        ) : (
                            filteredUsers.map(u => {
                                const lastMsg = u.messages[u.messages.length - 1];
                                const isSelected = selectedUser?.id === u.id;
                                return (
                                    <button
                                        key={u.id}
                                        onClick={() => handleSelectUser(u)}
                                        className={`w-full flex items-center gap-3 px-4 py-3.5 transition-all text-left border-b border-gray-50 ${
                                            isSelected ? 'bg-[#E8F5E9] border-l-4 border-l-[#2E7D32]' : 'hover:bg-gray-50'
                                        }`}
                                    >
                                        <Avatar initials={u.initials} color={u.color} online={u.online} />
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-baseline mb-0.5">
                                                <span className={`font-bold text-sm truncate ${isSelected ? 'text-[#2E7D32]' : 'text-gray-900'}`}>{u.name}</span>
                                                {lastMsg && <span className="text-[10px] text-gray-400 shrink-0 ml-2">{lastMsg.time}</span>}
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs text-gray-400 truncate">
                                                    {lastMsg ? (lastMsg.from === 'me' ? `You: ${formatMessage(lastMsg.text)}` : formatMessage(lastMsg.text)) : 'Start a conversation'}
                                                </span>
                                                {u.unread > 0 && (
                                                    <span className="ml-2 w-5 h-5 bg-[#2E7D32] text-white text-[10px] font-black rounded-full flex items-center justify-center shrink-0">
                                                        {u.unread}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </button>
                                );
                            })
                        )}
                    </div>
                </div>

                {/* ─── Right: Chat Thread ─── */}
                <div className={`${isMobileListOpen ? 'hidden' : 'flex'} md:flex flex-col flex-1 min-w-0`}>
                    {selectedUser ? (
                        <>
                            {/* Chat Header */}
                            <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3 shrink-0 shadow-sm">
                                <button
                                    onClick={() => setIsMobileListOpen(true)}
                                    className="md:hidden text-gray-500 hover:text-gray-700 p-1"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                                </button>
                                <Avatar initials={selectedUser.initials} color={selectedUser.color} online={selectedUser.online} />
                                <div>
                                    <p className="font-bold text-gray-900">{selectedUser.name}</p>
                                    <p className="text-xs text-gray-400 flex items-center gap-1">
                                        <span className={`w-2 h-2 rounded-full ${selectedUser.online ? 'bg-[#2E7D32]' : 'bg-gray-300'}`} />
                                        {selectedUser.online ? 'Online' : 'Offline'} · {selectedUser.role}
                                    </p>
                                </div>
                                <div className="ml-auto flex items-center gap-2">
                                    <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors" title="Search in chat">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                    </button>
                                    <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors" title="More options">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" /></svg>
                                    </button>
                                </div>
                            </div>

                            {/* Messages */}
                            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-gradient-to-b from-gray-50 to-white">
                                {currentMessages.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center h-full text-center py-16">
                                        <div className="w-20 h-20 bg-[#E8F5E9] rounded-2xl flex items-center justify-center mb-4">
                                            <svg className="w-10 h-10 text-[#2E7D32]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                            </svg>
                                        </div>
                                        <h3 className="font-bold text-gray-700 mb-1">No messages yet</h3>
                                        <p className="text-gray-400 text-sm">Say hello to {selectedUser.name.split(' ')[0]}! 👋</p>
                                    </div>
                                ) : (
                                    <>
                                        {/* Date divider */}
                                        <div className="flex items-center gap-3">
                                            <div className="flex-1 h-px bg-gray-200" />
                                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Today</span>
                                            <div className="flex-1 h-px bg-gray-200" />
                                        </div>

                                        {currentMessages.map((msg) => {
                                            const isMe = msg.from === 'me';
                                            return (
                                                <div key={msg.id} className={`flex gap-3 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                                                    {!isMe && <Avatar initials={selectedUser.initials} color={selectedUser.color} size="sm" />}
                                                    <div className={`max-w-[70%] ${isMe ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                                                        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                                                            isMe
                                                                ? 'bg-gradient-to-br from-[#2E7D32] to-[#26A69A] text-white rounded-tr-sm shadow-md'
                                                                : 'bg-white text-gray-800 rounded-tl-sm shadow-sm border border-gray-100'
                                                        }`}>
                                                            {msg.text}
                                                        </div>
                                                        <span className="text-[10px] text-gray-400 font-medium px-1">{msg.time}</span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                        <div ref={messagesEndRef} />
                                    </>
                                )}
                            </div>

                            {/* Message Input */}
                            <div className="bg-white border-t border-gray-200 p-4 shrink-0">
                                <form onSubmit={handleSend} className="flex items-end gap-3">
                                    <div className="flex-1 bg-gray-50 border border-gray-200 rounded-2xl flex items-end overflow-hidden focus-within:ring-2 focus-within:ring-[#2E7D32] focus-within:border-transparent transition-all">
                                        <textarea
                                            ref={inputRef}
                                            id="chat-message-input"
                                            value={messageText}
                                            onChange={e => setMessageText(e.target.value)}
                                            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(e); } }}
                                            placeholder={`Message ${selectedUser.name.split(' ')[0]}...`}
                                            rows={1}
                                            className="flex-1 bg-transparent px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none resize-none max-h-32"
                                        />
                                        <div className="flex items-center gap-1 px-2 pb-2">
                                            <button type="button" className="p-1.5 text-gray-400 hover:text-[#2E7D32] transition-colors rounded-lg hover:bg-gray-100" title="Attach file">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
                                            </button>
                                            <button type="button" className="p-1.5 text-gray-400 hover:text-[#2E7D32] transition-colors rounded-lg hover:bg-gray-100" title="Emoji">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                            </button>
                                        </div>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={!messageText.trim()}
                                        id="send-message-btn"
                                        className="w-12 h-12 bg-gradient-to-br from-[#2E7D32] to-[#26A69A] hover:from-[#1B5E20] hover:to-[#1B7F74] disabled:opacity-40 text-white rounded-2xl shadow-md hover:shadow-[#2E7D32]/30 transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center shrink-0"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                        </svg>
                                    </button>
                                </form>
                                <p className="text-[10px] text-gray-400 text-center mt-2">Press Enter to send · Shift+Enter for new line</p>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex items-center justify-center bg-gray-50">
                            <div className="text-center">
                                <div className="w-24 h-24 bg-emerald-50 rounded-3xl flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-12 h-12 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-700 mb-2">Select a Conversation</h3>
                                <p className="text-gray-400 text-sm">Choose a community member from the left to start chatting</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
