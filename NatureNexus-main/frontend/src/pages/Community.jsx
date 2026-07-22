import React, { useState, useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

// ─── Mock Data ────────────────────────────────────────────────────────────────
const AVATAR_COLORS = [
    'bg-emerald-500', 'bg-teal-500', 'bg-blue-500',
    'bg-violet-500', 'bg-rose-500', 'bg-amber-500', 'bg-cyan-500',
];

const INITIAL_POSTS = [
    {
        id: 1, author: 'Sarah K.', authorInitials: 'S', avatarColor: 'bg-emerald-500',
        role: 'Active Donor', time: '2 hours ago', category: 'Plantation',
        content: 'Just saw the latest images from the Amazon reforestation project 🌿 It\'s incredibly inspiring to see the impact of our collective donations! Can\'t wait for the next milestone update from the team.',
        image: null,
        tags: ['#Plantation', '#Progress', '#Amazon'],
        likes: 124, comments: [], isLikedByMe: false, showComments: false,
    },
    {
        id: 2, author: 'David L.', authorInitials: 'D', avatarColor: 'bg-blue-500',
        role: 'Project Leader', time: '5 hours ago', category: 'Ocean Cleaning',
        content: '🏖️ We\'re organizing a local beach cleanup this weekend in Santa Monica! If anyone is based in the area, we\'d love extra hands. Safety gear and refreshments are provided, funded directly by NatureNexus. Let\'s make a difference together!',
        image: null,
        tags: ['#OceanCleaning', '#Volunteer', '#SantaMonica'],
        likes: 389,
        comments: [
            { id: 101, author: 'Elena R.', initials: 'E', avatarColor: 'bg-violet-500', content: "I'll be there! Bringing two friends along. 🌊", time: '4 hrs ago', likes: 12, isLiked: false },
            { id: 102, author: 'James W.', initials: 'J', avatarColor: 'bg-amber-500', content: 'Is there a registration link? Would love to sign up officially.', time: '3 hrs ago', likes: 5, isLiked: false },
        ],
        isLikedByMe: true, showComments: true,
    },
    {
        id: 3, author: 'Priya S.', authorInitials: 'P', avatarColor: 'bg-rose-500',
        role: 'New Member', time: '1 day ago', category: 'Wildlife',
        content: 'I\'m new here! Can someone explain how the stray animal shelter funds are distributed locally vs globally? I\'m trying to understand the impact breakdown before my next donation 🐾',
        image: null,
        tags: ['#Question', '#StrayAnimals', '#Transparency'],
        likes: 45, comments: [], isLikedByMe: false, showComments: false,
    },
    {
        id: 4, author: 'Marcus T.', authorInitials: 'M', avatarColor: 'bg-teal-500',
        role: 'Verified Donor', time: '2 days ago', category: 'Carbon',
        content: '📊 Just checked the carbon offset dashboard — we collectively offset over 14,200 tonnes of CO₂ this quarter! That\'s equivalent to taking roughly 3,100 cars off the road for an entire year. Incredible community effort. Let\'s keep it going!',
        image: null,
        tags: ['#CarbonOffset', '#ClimateAction', '#Impact'],
        likes: 512, comments: [], isLikedByMe: false, showComments: false,
    },
];

const TRENDING_TAGS = ['#Plantation', '#OceanCleaning', '#CarbonOffset', '#Wildlife', '#Volunteer', '#ClimateAction', '#Transparency'];

const ACTIVE_MEMBERS = [
    { name: 'Elena R.', role: 'Top Donor', initials: 'E', color: 'bg-violet-500' },
    { name: 'Marcus T.', role: 'Verified', initials: 'M', color: 'bg-teal-500' },
    { name: 'David L.', role: 'Project Lead', initials: 'D', color: 'bg-blue-500' },
    { name: 'Sarah K.', role: 'Active Donor', initials: 'S', color: 'bg-emerald-500' },
];

// ─── Utilities ────────────────────────────────────────────────────────────────
function timeAgo(date) { return date; }

function Avatar({ initials, color, size = 'md' }) {
    const sizeMap = { sm: 'w-8 h-8 text-xs', md: 'w-11 h-11 text-base', lg: 'w-14 h-14 text-xl' };
    return (
        <div className={`${sizeMap[size]} ${color} rounded-full flex items-center justify-center font-bold text-white shrink-0 shadow-sm`}>
            {initials}
        </div>
    );
}

// ─── Comment Component ────────────────────────────────────────────────────────
function Comment({ comment, onLike }) {
    return (
        <div className="flex gap-3 group">
            <Avatar initials={comment.initials} color={comment.avatarColor} size="sm" />
            <div className="flex-1 bg-gray-50 rounded-2xl px-4 py-3 border border-gray-100">
                <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-gray-900 text-sm">{comment.author}</span>
                    <span className="text-[10px] text-gray-400">{comment.time}</span>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">{comment.content}</p>
                <button
                    onClick={onLike}
                    className={`mt-2 flex items-center gap-1 text-xs font-semibold transition-colors ${comment.isLiked ? 'text-rose-500' : 'text-gray-400 hover:text-rose-500'}`}
                >
                    <svg className="w-3.5 h-3.5" fill={comment.isLiked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    {comment.likes}
                </button>
            </div>
        </div>
    );
}

// ─── Post Card Component ──────────────────────────────────────────────────────
function PostCard({ post, currentUser, onLike, onToggleComments, onAddComment, onLikeComment }) {
    const [commentText, setCommentText] = useState('');
    const inputRef = useRef();
    const isLoggedIn = !!currentUser?.username;

    const handleSubmitComment = (e) => {
        e.preventDefault();
        if (!commentText.trim()) return;
        onAddComment(post.id, commentText);
        setCommentText('');
    };

    const CATEGORY_COLORS = {
        'Plantation': 'bg-emerald-100 text-emerald-700',
        'Ocean Cleaning': 'bg-blue-100 text-blue-700',
        'Wildlife': 'bg-amber-100 text-amber-700',
        'Carbon': 'bg-purple-100 text-purple-700',
        'default': 'bg-gray-100 text-gray-700',
    };
    const catColor = CATEGORY_COLORS[post.category] || CATEGORY_COLORS['default'];

    return (
        <article className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
            {/* Post Header */}
            <div className="p-6 pb-4">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <Avatar initials={post.authorInitials} color={post.avatarColor} />
                        <div>
                            <div className="flex items-center gap-2 flex-wrap">
                                <h4 className="font-bold text-gray-900 leading-tight">{post.author}</h4>
                                <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-full uppercase tracking-wider">
                                    {post.role}
                                </span>
                                <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full uppercase tracking-wider ${catColor}`}>
                                    {post.category}
                                </span>
                            </div>
                            <span className="text-xs text-gray-400 font-medium">{post.time}</span>
                        </div>
                    </div>
                    <button className="text-gray-300 hover:text-gray-500 transition-colors p-1">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                        </svg>
                    </button>
                </div>

                {/* Post Content */}
                <p className="text-gray-800 leading-relaxed mb-4 font-[450]">{post.content}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                    {post.tags.map(tag => (
                        <span key={tag} className="text-emerald-600 bg-emerald-50 hover:bg-emerald-100 cursor-pointer transition-colors px-2.5 py-1 rounded-lg text-xs font-bold">
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Action Bar */}
                <div className="flex items-center gap-1 pt-3 border-t border-gray-50">
                    <button
                        onClick={() => isLoggedIn && onLike(post.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold transition-all ${
                            post.isLikedByMe
                                ? 'bg-rose-50 text-rose-500 hover:bg-rose-100'
                                : 'text-gray-500 hover:bg-gray-50 hover:text-rose-500'
                        }`}
                    >
                        <svg className="w-4.5 h-4.5" style={{ width: '18px', height: '18px' }} fill={post.isLikedByMe ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        <span>{post.likes}</span>
                    </button>

                    <button
                        onClick={() => onToggleComments(post.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold transition-all ${
                            post.showComments
                                ? 'bg-emerald-50 text-emerald-600'
                                : 'text-gray-500 hover:bg-gray-50 hover:text-emerald-600'
                        }`}
                    >
                        <svg style={{ width: '18px', height: '18px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <span>{post.comments.length} {post.comments.length === 1 ? 'Reply' : 'Replies'}</span>
                    </button>

                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-50 hover:text-blue-500 transition-all ml-auto">
                        <svg style={{ width: '18px', height: '18px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                        </svg>
                        Share
                    </button>
                </div>
            </div>

            {/* Comments Section (collapsible) */}
            {post.showComments && (
                <div className="bg-gray-50/50 border-t border-gray-100 px-6 py-4 space-y-3">
                    {post.comments.map(comment => (
                        <Comment
                            key={comment.id}
                            comment={comment}
                            onLike={() => onLikeComment(post.id, comment.id)}
                        />
                    ))}

                    {/* Add Comment */}
                    {isLoggedIn ? (
                        <form onSubmit={handleSubmitComment} className="flex gap-2 pt-1">
                            <Avatar
                                initials={currentUser.username.charAt(0).toUpperCase()}
                                color={AVATAR_COLORS[currentUser.username.length % AVATAR_COLORS.length]}
                                size="sm"
                            />
                            <div className="flex-1 flex gap-2">
                                <input
                                    ref={inputRef}
                                    value={commentText}
                                    onChange={e => setCommentText(e.target.value)}
                                    placeholder="Add a reply..."
                                    className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
                                />
                                <button
                                    type="submit"
                                    disabled={!commentText.trim()}
                                    className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white px-4 py-2 rounded-xl text-sm font-bold transition-all"
                                >
                                    Reply
                                </button>
                            </div>
                        </form>
                    ) : (
                        <p className="text-xs text-gray-400 text-center py-1">
                            <Link to="/login" className="text-emerald-600 font-bold hover:underline">Sign in</Link> to join the conversation
                        </p>
                    )}
                </div>
            )}
        </article>
    );
}

// ─── Main Community Page ──────────────────────────────────────────────────────
export default function Community() {
    const user = useSelector((state) => state.user);
    const isLoggedIn = !!user?.username;

    const [posts, setPosts] = useState(INITIAL_POSTS);
    const [newPostContent, setNewPostContent] = useState('');
    const [newPostCategory, setNewPostCategory] = useState('Plantation');
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('all');
    const [activeTag, setActiveTag] = useState(null);
    const [isPosting, setIsPosting] = useState(false);

    // ── Actions ──
    const handlePostSubmit = (e) => {
        e.preventDefault();
        if (!newPostContent.trim() || !isLoggedIn) return;
        setIsPosting(true);
        setTimeout(() => {
            const np = {
                id: Date.now(),
                author: user.username,
                authorInitials: user.username.charAt(0).toUpperCase(),
                avatarColor: AVATAR_COLORS[user.username.length % AVATAR_COLORS.length],
                role: user.role || 'Community Member',
                time: 'Just now',
                category: newPostCategory,
                content: newPostContent,
                tags: [`#${newPostCategory}`],
                likes: 0,
                comments: [],
                isLikedByMe: false,
                showComments: false,
            };
            setPosts(prev => [np, ...prev]);
            setNewPostContent('');
            setIsPosting(false);
        }, 400);
    };

    const handleLike = (postId) => {
        setPosts(prev => prev.map(p =>
            p.id === postId
                ? { ...p, likes: p.isLikedByMe ? p.likes - 1 : p.likes + 1, isLikedByMe: !p.isLikedByMe }
                : p
        ));
    };

    const handleToggleComments = (postId) => {
        setPosts(prev => prev.map(p => p.id === postId ? { ...p, showComments: !p.showComments } : p));
    };

    const handleAddComment = (postId, text) => {
        const newComment = {
            id: Date.now(),
            author: user.username,
            initials: user.username.charAt(0).toUpperCase(),
            avatarColor: AVATAR_COLORS[user.username.length % AVATAR_COLORS.length],
            content: text,
            time: 'Just now',
            likes: 0,
            isLiked: false,
        };
        setPosts(prev => prev.map(p =>
            p.id === postId ? { ...p, comments: [...p.comments, newComment] } : p
        ));
    };

    const handleLikeComment = (postId, commentId) => {
        setPosts(prev => prev.map(p => {
            if (p.id !== postId) return p;
            return {
                ...p,
                comments: p.comments.map(c =>
                    c.id === commentId
                        ? { ...c, likes: c.isLiked ? c.likes - 1 : c.likes + 1, isLiked: !c.isLiked }
                        : c
                ),
            };
        }));
    };

    // ── Filtering ──
    const filteredPosts = posts.filter(p => {
        if (activeTab === 'mine' && p.author !== user?.username) return false;
        if (activeTab === 'trending' && p.likes < 100) return false;
        if (activeTag && !p.tags.includes(activeTag)) return false;
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            return p.content.toLowerCase().includes(q) || p.author.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q));
        }
        return true;
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#f0fdf4] via-[#fafafa] to-[#f0f9ff] pt-24 pb-20">

            {/* ── Hero Header ── */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
                {/* <div className="relative bg-gradient-to-r from-[#1b4332] to-[#0d4040] rounded-3xl p-10 overflow-hidden shadow-2xl"> */}
                <div className="relative bg-gradient-to-r from-[#1b4332] to-[#0d4040] rounded-3xl p-10 overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-400/10 rounded-full -mr-20 -mt-20 blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-60 h-60 bg-teal-400/10 rounded-full -ml-16 -mb-16 blur-2xl" />
                    <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                        <div>
                            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold uppercase tracking-widest text-xs mb-3">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                Live Community Hub
                            </span>
                            <h1 className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tight">
                                Nexus <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Discussions</span>
                            </h1>
                            <p className="text-gray-400 text-lg max-w-xl">Connect with fellow changemakers. Share updates, ask questions, and celebrate our collective impact.</p>
                        </div>
                        <div className="flex gap-6 text-center shrink-0">
                            <div>
                                <p className="text-3xl font-black text-emerald-400">{posts.length}</p>
                                <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Posts</p>
                            </div>
                            <div className="w-px bg-white/10" />
                            <div>
                                <p className="text-3xl font-black text-white">{posts.reduce((a, p) => a + p.likes, 0)}</p>
                                <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Likes</p>
                            </div>
                            <div className="w-px bg-white/10" />
                            <div>
                                <p className="text-3xl font-black text-teal-400">{posts.reduce((a, p) => a + p.comments.length, 0)}</p>
                                <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Replies</p>
                            </div>
                        </div>
                    </div>

                    {/* Search Bar */}
                    <div className="relative mt-8 max-w-2xl">
                        <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            id="community-search"
                            type="text"
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            placeholder="Search posts, authors, or tags..."
                            className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl pl-12 pr-4 py-3.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all"
                        />
                        {searchQuery && (
                            <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* ─── Main Feed ─── */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* Tabs */}
                        <div className="flex items-center gap-2 bg-white rounded-2xl p-1.5 shadow-sm border border-gray-100">
                            {[
                                { key: 'all', label: '🌍 All Posts' },
                                { key: 'trending', label: '🔥 Trending' },
                                { key: 'mine', label: '👤 My Posts' },
                            ].map(tab => (
                                <button
                                    key={tab.key}
                                    onClick={() => setActiveTab(tab.key)}
                                    className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-bold transition-all ${
                                        activeTab === tab.key
                                            ? 'bg-emerald-600 text-white shadow-md'
                                            : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Create Post */}
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                            {isLoggedIn ? (
                                <form onSubmit={handlePostSubmit} className="p-6">
                                    <div className="flex gap-4">
                                        <Avatar
                                            initials={user.username.charAt(0).toUpperCase()}
                                            color={AVATAR_COLORS[user.username.length % AVATAR_COLORS.length]}
                                        />
                                        <div className="flex-1">
                                            <textarea
                                                id="new-post-textarea"
                                                rows={3}
                                                value={newPostContent}
                                                onChange={e => setNewPostContent(e.target.value)}
                                                placeholder={`What's on your mind, ${user.username}?`}
                                                className="w-full border-2 border-gray-100 rounded-2xl p-4 focus:outline-none focus:border-emerald-400 transition-colors resize-none placeholder-gray-400 text-gray-800 font-[450]"
                                            />
                                            <div className="flex items-center gap-3 mt-3">
                                                <select
                                                    value={newPostCategory}
                                                    onChange={e => setNewPostCategory(e.target.value)}
                                                    className="text-sm font-semibold text-gray-600 border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-gray-50"
                                                >
                                                    <option>Plantation</option>
                                                    <option>Ocean Cleaning</option>
                                                    <option>Wildlife</option>
                                                    <option>Carbon</option>
                                                    <option>General</option>
                                                </select>
                                                <span className="flex-1" />
                                                <span className={`text-xs font-semibold ${newPostContent.length > 450 ? 'text-rose-500' : 'text-gray-400'}`}>
                                                    {newPostContent.length}/500
                                                </span>
                                                <button
                                                    type="submit"
                                                    disabled={!newPostContent.trim() || isPosting || newPostContent.length > 500}
                                                    className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white px-6 py-2 rounded-xl font-bold shadow-md transition-all flex items-center gap-2"
                                                >
                                                    {isPosting ? (
                                                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                                                    ) : (
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                                                    )}
                                                    Post
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            ) : (
                                <div className="p-8 text-center">
                                    <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                        <svg className="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">Join the Conversation</h3>
                                    <p className="text-gray-500 text-sm mb-5 max-w-sm mx-auto">Sign in to post, reply, and engage with the NatureNexus community.</p>
                                    <Link to="/login" className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-8 rounded-full shadow transition-all">
                                        Login&thinsp;/&thinsp;Signup
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Tag filter chip (when a tag is active) */}
                        {activeTag && (
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-500 font-medium">Filtered by:</span>
                                <span className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 font-bold text-sm px-3 py-1.5 rounded-lg border border-emerald-200">
                                    {activeTag}
                                    <button onClick={() => setActiveTag(null)} className="hover:text-red-500 transition-colors">
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                                    </button>
                                </span>
                            </div>
                        )}

                        {/* Posts Feed */}
                        {filteredPosts.length > 0 ? (
                            filteredPosts.map(post => (
                                <PostCard
                                    key={post.id}
                                    post={post}
                                    currentUser={user}
                                    onLike={handleLike}
                                    onToggleComments={handleToggleComments}
                                    onAddComment={handleAddComment}
                                    onLikeComment={handleLikeComment}
                                />
                            ))
                        ) : (
                            <div className="text-center py-16 bg-white rounded-3xl border border-gray-100">
                                <span className="text-5xl mb-4 block">🔍</span>
                                <h3 className="text-xl font-bold text-gray-700 mb-2">No posts found</h3>
                                <p className="text-gray-400 text-sm">Try a different search or tab filter</p>
                            </div>
                        )}
                    </div>

                    {/* ─── Right Sidebar ─── */}
                    <div className="space-y-6">

                        {/* Trending Tags */}
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
                            <h3 className="font-black text-gray-900 mb-4 flex items-center gap-2">
                                <span className="text-lg">🔥</span> Trending Topics
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {TRENDING_TAGS.map((tag, i) => (
                                    <button
                                        key={tag}
                                        onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                                        className={`px-3 py-1.5 rounded-xl text-sm font-bold transition-all border ${
                                            activeTag === tag
                                                ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                                                : 'bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100'
                                        }`}
                                    >
                                        {tag}
                                        <span className="ml-1 text-[10px] opacity-60">{Math.floor(Math.random() * 30) + 5}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Active Members */}
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
                            <h3 className="font-black text-gray-900 mb-4 flex items-center gap-2">
                                <span className="text-lg">⭐</span> Active Members
                            </h3>
                            <div className="space-y-3">
                                {ACTIVE_MEMBERS.map(member => (
                                    <div key={member.name} className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
                                        <div className="relative">
                                            <Avatar initials={member.initials} color={member.color} size="sm" />
                                            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900 text-sm">{member.name}</p>
                                            <p className="text-xs text-gray-400">{member.role}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Community Guidelines */}
                        <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-3xl p-6 text-white shadow-lg">
                            <h3 className="font-black mb-3 text-lg">🌿 Community Values</h3>
                            <ul className="space-y-2 text-sm text-emerald-100">
                                <li className="flex items-start gap-2"><span className="mt-0.5">✓</span> Be respectful and supportive</li>
                                <li className="flex items-start gap-2"><span className="mt-0.5">✓</span> Share verified information only</li>
                                <li className="flex items-start gap-2"><span className="mt-0.5">✓</span> Celebrate every impact milestone</li>
                                <li className="flex items-start gap-2"><span className="mt-0.5">✓</span> Ask questions freely — we learn together</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
