import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-gray-300 text-[#2E7D32] border-t border-[#C8E6C9] pt-5 pb-5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12"> */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 group mb-4">
                            <span className="text-2xl font-black tracking-tight text-gray-900">
                                Nature<span className="text-[#0288D1]">Nexus</span>
                            </span>
                        </Link>
                        <p className="text-[#2E7D32] text-sm leading-relaxed mb-6 font-medium">
                            Building trust and transparency in global environmental conservation. Join us in making a documented, lasting impact on our planet.
                        </p>
                    </div>
                    
                    <div>
                        <h4 className="text-gray-900 font-bold text-lg mb-4">Explore</h4>
                        <ul className="space-y-3 text-sm text-[#2E7D32] font-medium">
                            <li><Link to="/donate" className="hover:text-[#0288D1] transition-colors">Start Donating</Link></li>
                            <li><Link to="/impact" className="hover:text-[#0288D1] transition-colors">EcoTrace Hub</Link></li>
                            <li><Link to="/dashboard" className="hover:text-[#0288D1] transition-colors">Leaderboards</Link></li>
                            <li><Link to="/community" className="hover:text-[#0288D1] transition-colors">Community</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-gray-900 font-bold text-lg mb-4">Company</h4>
                        <ul className="space-y-3 text-sm text-[#2E7D32] font-medium">
                            <li><Link to="/about" className="hover:text-[#0288D1] transition-colors">About Us</Link></li>
                            <li><Link to="/mission" className="hover:text-[#0288D1] transition-colors">Our Mission</Link></li>
                            <li><Link to="/contact" className="hover:text-[#0288D1] transition-colors">Contact Support</Link></li>
                            <li><Link to="/partner" className="hover:text-[#0288D1] transition-colors">Partner with Us</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-gray-900 font-bold text-lg mb-4">Subscribe</h4>
                        <p className="text-[#2E7D32] font-medium text-sm mb-4">Get the latest updates on our environmental milestones.</p>
                        <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
                            <input 
                                type="email" 
                                placeholder="Email Address" 
                                className="bg-white text-gray-900 placeholder-gray-400 border border-[#C8E6C9] rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#2E7D32] text-sm shadow-sm"
                            />
                            <button className="bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-bold rounded-lg px-4 py-2.5 transition-colors text-sm shadow-md">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-[#C8E6C9] pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-medium text-[#2E7D32]">
                    <p>© 2026 NatureNexus. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-[#0288D1] transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-[#0288D1] transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}