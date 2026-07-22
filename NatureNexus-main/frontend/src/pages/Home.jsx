import React from 'react';
import { Link } from 'react-router-dom';
import CategoryCard from '../components/CategoryCard';
import { categories } from '../categoriesData';

export default function Home() {
  return (
    <div className="bg-white min-h-screen">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-green-800  to-gray-200 pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="absolute inset-0 z-0">
            {/* <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-[#E8F5E9] opacity-50 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-[#E0F2F1] opacity-50 blur-3xl"></div> */}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block py-1.5 px-4 rounded-full bg-[#E8F5E9] text-[#2E7D32] font-bold text-sm tracking-wide mb-6">
                100% Transparency. Zero Hidden Fees.
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight mb-8">
                Join Hands for a <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E7D32] to-[#0288D1]">
                    Sustainable Future
                </span>
            </h1>
            <p className="mt-6 text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-medium leading-relaxed">
                Your donations directly fuel plantation drives, ocean cleanup operations, wildlife protection, and disaster relief. Track every dollar globally.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/donate" className="px-10 py-4 bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-lg font-bold rounded-full shadow-xl hover:shadow-[#2E7D32]/30 transform hover:-translate-y-1 transition-all duration-300">
                    Start Donating Now
                </Link>
                <Link to="/impact" className="px-10 py-4 bg-white border-2 border-gray-200 hover:border-[#2E7D32] text-gray-700 hover:text-[#2E7D32] text-lg font-bold rounded-full shadow-sm hover:shadow-md transition-all duration-300">
                    View Impact Reports
                </Link>
            </div>
        </div>
      </div>

      {/* Featured Statistics (Mock) */}
      <div className="bg-[#E8F5E9] border-y border-[#C8E6C9] py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-[#C8E6C9]">
                  <div>
                      <p className="text-4xl font-black text-[#2E7D32] mb-1">$2.4M</p>
                      <p className="font-semibold text-[#2E7D32] text-sm uppercase tracking-wider">Funds Raised</p>
                  </div>
                  <div>
                      <p className="text-4xl font-black text-[#2E7D32] mb-1">12K+</p>
                      <p className="font-semibold text-[#2E7D32] text-sm uppercase tracking-wider">Global Donors</p>
                  </div>
                  <div>
                      <p className="text-4xl font-black text-[#2E7D32] mb-1">45</p>
                      <p className="font-semibold text-[#2E7D32] text-sm uppercase tracking-wider">Active Projects</p>
                  </div>
                  <div>
                      <p className="text-4xl font-black text-[#2E7D32] mb-1">100%</p>
                      <p className="font-semibold text-[#2E7D32] text-sm uppercase tracking-wider\">Transparency</p>
                  </div>
              </div>
          </div>
      </div>

      {/* Donation Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">Causes That Need You</h2>
            <p className="text-xl text-gray-600">Select a verified verified environmental initiative below and make an impact today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, index) => (
            <CategoryCard
              key={index}
              emoji={cat.emoji}
              title={cat.title}
              description={cat.description}
              color={cat.color}
              image={cat.image}
              gradient={cat.gradient}
            />
          ))}
        </div>
      </div>

    </div>
  );
}