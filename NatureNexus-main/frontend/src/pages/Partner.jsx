import React from 'react';
import { Link } from 'react-router-dom';

export default function Partner() {
    return (
        <div className="bg-white min-h-screen pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                    <div>
                        <span className="text-[#2E7D32] font-bold uppercase tracking-widest text-sm mb-3 block">Corporate & NGO Partnerships</span>
                        <h1 className="text-5xl font-black text-gray-900 mb-6 tracking-tight">Scale Your <span className="text-[#2E7D32]">Impact.</span></h1>
                        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                            NatureNexus provides the verified infrastructure you need to fulfill ESG requirements, match employee donations, or deploy large-scale environmental grants with absolute transparency.
                        </p>
                        <div className="flex gap-4">
                            <button className="px-8 py-4 bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-bold rounded-full shadow-lg transition-all">Submit NGO Proposal</button>
                            <Link to="/contact" className="px-8 py-4 bg-white border-2 border-[#2E7D32] text-[#2E7D32] hover:bg-[#E8F5E9] font-bold rounded-full shadow-sm transition-all">Talk to Corporate Sales</Link>
                        </div>
                    </div>
                    <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Why partner with us?</h3>
                        <ul className="space-y-6">
                            <li className="flex gap-4">
                                <div className="text-[#2E7D32] bg-[#E8F5E9] p-2 rounded-lg shrink-0 h-min">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Tax Auditable Reports</h4>
                                    <p className="text-sm text-gray-500 mt-1">Get immediate access to verified ledger reports for end-of-year tax deductions and ESG filings.</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="text-[#2E7D32] bg-[#E8F5E9] p-2 rounded-lg shrink-0 h-min">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Zero-Friction Matching</h4>
                                    <p className="text-sm text-gray-500 mt-1">Set up automated employee donation matching campaigns securely through our API.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="text-center">
                    <p className="text-gray-500 font-bold uppercase tracking-wider mb-8">Trusted by global leaders</p>
                    <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale">
                        {/* Mock Logos */}
                        <div className="text-2xl font-black font-serif">EcoTech</div>
                        <div className="text-2xl font-black tracking-tighter">SOLARIS</div>
                        <div className="text-2xl font-black font-mono">OceanLife</div>
                        <div className="text-2xl font-black">GREEN<span className="font-light">CORP</span></div>
                    </div>
                </div>

            </div>
        </div>
    );
}
