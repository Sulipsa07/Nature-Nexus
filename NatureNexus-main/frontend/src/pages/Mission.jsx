import React from 'react';
import { Link } from 'react-router-dom';

export default function Mission() {
    return (
        <div className="bg-white min-h-screen pt-32 pb-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-[#E8F5E9] opacity-50 blur-3xl"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <div className="text-center mb-20">
                    <span className="text-[#2E7D32] font-bold uppercase tracking-widest text-sm mb-3 block">Vision 2030</span>
                    <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 tracking-tight">
                        To Reverse <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E7D32] to-[#0288D1]">Ecological Decline.</span>
                    </h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-md hover:border-[#C8E6C9] hover:shadow-lg transition-all">
                        <div className="text-4xl mb-6 bg-[#E8F5E9] w-16 h-16 rounded-2xl flex items-center justify-center text-[#2E7D32] font-bold border border-[#C8E6C9]">01</div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Restore Ecosystems</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Plant 500 million native trees and rehabilitate 200,000 acres of critical wildlife habitat by the end of the decade.
                        </p>
                    </div>
                    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-md hover:border-blue-200 hover:shadow-lg transition-all transform md:-translate-y-8">
                        <div className="text-4xl mb-6 bg-[#E1F5FE] w-16 h-16 rounded-2xl flex items-center justify-center text-[#0288D1] font-bold border border-[#B3E5FC]">02</div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Clean Oceans</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Remove 50 million pounds of macro-plastics from the ocean surface and intercept coastal waste before it enters marine systems.
                        </p>
                    </div>
                    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-md hover:border-[#FFE0B2] hover:shadow-lg transition-all">
                        <div className="text-4xl mb-6 bg-[#FFF3E0] w-16 h-16 rounded-2xl flex items-center justify-center text-[#FFA726] font-bold border border-[#FFE0B2]">03</div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Total Transparency</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Force a paradigm shift in the charitable sector by maintaining an open ledger where 100% of donations are publicly traceable.
                        </p>
                    </div>
                </div>

                <div className="text-center bg-[#E8F5E9] p-12 rounded-3xl border border-[#C8E6C9] shadow-sm">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to align with our mission?</h2>
                    <p className="text-gray-600 mb-8 max-w-2xl mx-auto">We cannot do this alone. It requires governments, corporations, and individuals moving in unified direction.</p>
                    <Link to="/donate" className="px-8 py-4 bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-bold rounded-full transition-colors text-lg shadow-lg">
                        Join The Movement
                    </Link>
                </div>

            </div>
        </div>
    );
}
