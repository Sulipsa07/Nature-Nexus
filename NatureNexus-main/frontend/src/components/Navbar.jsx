import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { clearUser } from '../store/userSlice';

export default function Navbar() {
    const user = useSelector((state) => state.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const menuRef = useRef(null);
    const mobileMenuRef = useRef(null);

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Handle click outside profile menu
    useEffect(() => {
        function handleClickOutside(event) {
            if (menuRef.current && !menuRef.current.contains(event.target)) setIsMenuOpen(false);
            if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) setIsMobileOpen(false);
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => { setIsMobileOpen(false); }, [location.pathname]);

    const isAdmin = user?.role === 'ADMIN' || user?.role === 'admin';

    const handleProfileClick = () => { setIsMenuOpen(false); navigate('/profile'); };
    const handleLogout = () => {
        setIsMenuOpen(false);
        dispatch(clearUser());
        localStorage.removeItem('user');
        navigate('/');
    };

    // navigation
    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Donate', path: '/donate' },
        { name: 'EcoTrace', path: '/impact' },
        { name: 'Community', path: '/community' },
        user?.username
            ? isAdmin
                ? { name: '⚡ Admin', path: '/admin' }
                : { name: 'Dashboard', path: '/dashboard' }
            : { name: 'Dashboard', path: '/dashboard' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        // <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-gray/200 backdrop-blur-md shadow-sm border-b border-gray-100' : 'bg-gray-200 border-b border-transparent'}`}>
        <nav className="fixed w-full top-0 z-50 transition-all duration-300 bg-gray-300 border-b border-transparent">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">

                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="flex items-center gap-2 group">

                            <img className="h-25 w-25" src="src/assets/logo.png" alt="" />

                            <span className="text-2xl font-black tracking-tight group-hover:tracking-wide transition-all text-gray-900">
                                Nature<span className="text-emerald-500">Nexus</span>
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex space-x-1 items-center">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${isActive(link.path)
                                        ? 'bg-emerald-50 text-emerald-700 shadow-sm border border-emerald-100/50'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border border-transparent'
                                    } ${link.path === '/admin' ? '!bg-amber-50 !text-amber-700 !border-amber-100 hover:!bg-amber-100' : ''}`}
                            >
                                {link.name}
                            </Link>
                        ))}

                        {/* Auth */}
                        {(!user || !user.username) ? (
                            <div className="flex pl-4 ml-2 border-l border-gray-200">
                                <Link
                                    to="/login"
                                    className="px-5 py-2.5 rounded-full text-sm font-bold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 bg-emerald-600 text-white hover:bg-emerald-700"
                                >
                                    Login&thinsp;/&thinsp;Signup
                                </Link>
                            </div>
                        ) : (
                            <div className="relative ml-4 pl-4 border-l border-gray-200" ref={menuRef}>
                                <button
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    className="flex text-sm border-2 border-transparent rounded-full focus:outline-none focus:border-emerald-300 transition-colors cursor-pointer group"
                                >
                                    {user.profilePicture ? (
                                        <img className="h-11 w-11 rounded-full object-cover border-2 shadow-sm border-gray-200 group-hover:border-emerald-400" src={user.profilePicture} alt="User profile" />
                                    ) : (
                                        <div className="h-11 w-11 rounded-full shadow-sm flex items-center justify-center font-bold text-lg transition-colors bg-emerald-100 text-emerald-700 border-2 border-emerald-200 group-hover:border-emerald-400">
                                            {user.username?.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                </button>

                                {isMenuOpen && (
                                    <div className="origin-top-right absolute right-0 mt-3 w-60 rounded-2xl shadow-xl py-2 bg-white ring-1 ring-black ring-opacity-5 divide-y divide-gray-100 border border-gray-100 animate-fade-in-down">
                                        <div className="px-4 py-3 bg-gray-50/80 rounded-t-xl">
                                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-0.5">Signed in as</p>
                                            <p className="text-sm font-bold text-gray-900 truncate">{user.email || user.username}</p>
                                            {isAdmin && (
                                                <span className="inline-flex items-center gap-1 text-[10px] font-black text-amber-700 bg-amber-100/80 px-2 py-0.5 rounded-full mt-1 border border-amber-200">
                                                    ⚡ ADMIN
                                                </span>
                                            )}
                                        </div>
                                        <div className="py-2">
                                            <button onClick={handleProfileClick} className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors font-medium">
                                                <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                                My Profile
                                            </button>
                                            <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors font-medium">
                                                <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                                                My Dashboard
                                            </Link>
                                            {isAdmin && (
                                                <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="flex w-full items-center px-4 py-2 text-sm text-amber-700 hover:bg-amber-50 transition-colors font-medium">
                                                    <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                                    Admin Panel
                                                </Link>
                                            )}
                                            <Link to="/chat" onClick={() => setIsMenuOpen(false)} className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors font-medium">
                                                <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                                                Messages
                                            </Link>
                                        </div>
                                        <div className="py-1">
                                            <button onClick={handleLogout} className="flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors font-medium">
                                                <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                                                Sign Out
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Mobile Hamburger */}
                    <div className="md:hidden" ref={mobileMenuRef}>
                        <button
                            id="mobile-menu-btn"
                            onClick={() => setIsMobileOpen(!isMobileOpen)}
                            className="p-2 rounded-lg transition-colors text-gray-700 hover:bg-gray-100"
                        >
                            {isMobileOpen
                                ? <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                : <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                            }
                        </button>

                        {isMobileOpen && (
                            <div className="absolute top-20 left-0 right-0 bg-white shadow-2xl border-b border-gray-100 py-4 px-4 space-y-1 z-50">
                                {navLinks.map((link) => (
                                    <Link key={link.name} to={link.path}
                                        className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${isActive(link.path) ? 'bg-emerald-50 text-emerald-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                                        {link.name}
                                    </Link>
                                ))}
                                <div className="pt-2 border-t border-gray-100 mt-2">
                                    {(!user || !user.username) ? (
                                        <Link to="/login" className="block w-full text-center bg-emerald-600 text-white font-bold py-3 px-4 rounded-xl hover:bg-emerald-700 transition-all shadow-md">
                                            Login&thinsp;/&thinsp;Signup
                                        </Link>
                                    ) : (
                                        <div className="space-y-1">
                                            <button onClick={handleProfileClick} className="block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50">My Profile</button>
                                            {isAdmin && (
                                                <Link to="/admin" className="block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-amber-700 hover:bg-amber-50">⚡ Admin Panel</Link>
                                            )}
                                            <button onClick={handleLogout} className="block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50">Sign Out</button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
