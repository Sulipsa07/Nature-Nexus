import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Signup from './pages/Signup';
import Footer from './components/Footer';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import Donation from './pages/Donation';
import EcoTrace from './pages/EcoTrace';
import Community from './pages/Community';
import Profile from './pages/Profile';
import About from './pages/About';
import Mission from './pages/Mission';
import Contact from './pages/Contact';
import Partner from './pages/Partner';
import Chat from './pages/Chat';
import ChatWidget from './components/ChatWidget';

// Only /chat is truly fullscreen (its own layout, no global Navbar/Footer).
// /dashboard and /admin now use the global Navbar.
const FULLSCREEN_ROUTES = ['/chat'];

function AppLayout() {
    const location = useLocation();
    const isFullscreen = FULLSCREEN_ROUTES.includes(location.pathname);

    return (
        <div className={`${isFullscreen ? '' : 'min-h-screen flex flex-col bg-white text-[#212121]'}`}>
            {!isFullscreen && <Navbar />}

            <main className={isFullscreen ? '' : 'flex-grow'}>
                <Routes>
                    {/* Public */}
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/mission" element={<Mission />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/partner" element={<Partner />} />

                    {/* Core features */}
                    <Route path="/donate" element={<Donation />} />
                    <Route path="/community" element={<Community />} />
                    <Route path="/chat" element={<Chat />} />

                    {/* Impact / EcoTrace — /impact is primary, /transparency kept for backward compat */}
                    <Route path="/impact" element={<EcoTrace />} />
                    <Route path="/transparency" element={<EcoTrace />} />

                    {/* Dashboards — use global Navbar, role-guarded internally */}
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/admin" element={<AdminDashboard />} />

                    {/* Profile */}
                    <Route path="/profile" element={<Profile />} />
                </Routes>
            </main>

            {!isFullscreen && <Footer />}

            {/* Floating chat widget — shown on all non-fullscreen pages */}
            {!isFullscreen && <ChatWidget />}
        </div>
    );
}

export default function App() {
    return (
        <Router>
            <AppLayout />
        </Router>
    );
}