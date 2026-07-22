import React from 'react';
import { Link } from 'react-router-dom';

export default function CategoryCard({ emoji, title, description, color, image, gradient }) {
  return (
    <div className={`relative rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2 group flex flex-col h-[400px]`}>
      
      {/* Background Image & Gradient */}
      <div className="absolute inset-0 z-0">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${gradient} mix-blend-multiply opacity-90`}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 p-8 h-full flex flex-col justify-end text-white">
        <div className="mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform shadow-lg">
            {emoji}
          </div>
          <h3 className="text-3xl font-black tracking-tight mb-2">
            {title}
          </h3>
          <p className="text-white/80 leading-relaxed font-medium mb-6 line-clamp-2">
            {description}
          </p>
          
          <Link 
            to="/donate" 
            className="inline-flex items-center gap-2 font-bold text-white hover:text-[#E1F5FE] transition-colors"
          >
            Fund this cause 
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </Link>
        </div>
      </div>
    </div>
  );
}