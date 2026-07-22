import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
    return (
        <div className="bg-white min-h-screen pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Hero Section */}
                <div className="text-center mb-20">
                    <span className="text-[#2E7D32] font-bold uppercase tracking-widest text-sm mb-3 block">Who We Are</span>
                    <h1 className="text-5xl font-black text-gray-900 mb-6 tracking-tight">
                        Built for the <span className="text-[#2E7D32]">Planet</span>. <br/> Driven by <span className="text-[#0288D1]">People</span>.
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        NatureNexus was founded in 2024 by a group of environmental scientists and technologists who were frustrated by the lack of transparency in global charities. We decided to fix it.
                    </p>
                </div>

                {/* Story Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
                    <div className="relative">
                        <div className="absolute inset-0 bg-[#E8F5E9] rounded-3xl transform translate-x-4 translate-y-4"></div>
                        <img src="https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?q=80&w=800&auto=format&fit=crop" alt="Team planting" className="relative rounded-3xl shadow-xl z-10 w-full object-cover h-96" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Origin Story</h2>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            It started with a simple question: <strong>"When I donate $100 to plant trees, where does it actually go?"</strong> 
                        </p>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            For decades, the charity sector has operated as a black box. Money goes in, and years later, a polished PDF report comes out. We realized that to mobilize the next generation of climate defenders, we needed undeniable proof.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            That's why we built NatureNexus. An open ledger. A direct bridge connecting global capital to local environmental heroes, with every single dollar tracked, audited, and verified.
                        </p>
                    </div>
                </div>

                {/* Mock Team */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-12">Meet the Leadership</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                        {[
                            {name: "Dr. Avery Chen", role: "Chief Ecologist", img: "👩‍🔬"},
                            {name: "Marcus Thorne", role: "Head of Transparency", img: "👨‍💻"},
                            {name: "Sarah Jenkins", role: "Global Operations", img: "👩‍💼"}
                        ].map(member => (
                            <div key={member.name} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="text-6xl mb-4 bg-[#E8F5E9] w-24 h-24 mx-auto rounded-full flex items-center justify-center">{member.img}</div>
                                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                                <p className="text-[#2E7D32] font-medium">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
