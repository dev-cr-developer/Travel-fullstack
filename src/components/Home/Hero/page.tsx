"use client"

import React from 'react';
import { Search, ShieldCheck, Star, ArrowRight, Video, User } from 'lucide-react';

const HealthcareHeroV3: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen bg-[#fafbfc] flex items-center overflow-hidden font-sans pt-20">
      
      {/* Soft Decorative Elements */}
      <div className="absolute top-0 right-0 w-[40%] h-[80%] bg-gradient-to-b from-[#00c6ab]/5 to-transparent rounded-bl-[200px] -z-10"></div>
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[100px] -z-10"></div>

      <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* --- LEFT CONTENT (7 Cols) --- */}
        <div className="lg:col-span-7 space-y-10">
          
          <div className="inline-flex items-center gap-3 bg-white px-4 py-2 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                  <User size={20} className="m-auto mt-1 text-gray-400" />
                </div>
              ))}
            </div>
            <p className="text-xs font-bold text-[#1e3a5f] uppercase tracking-tighter">
              Joined by <span className="text-[#00c6ab]">2,400+</span> new patients this month
            </p>
          </div>

          <h1 className="text-6xl md:text-[80px] font-black text-[#1e3a5f] leading-[0.95] tracking-tight">
            Better Health <br />
            <span className="text-[#00c6ab]  font-light">Better Life.</span>
          </h1>

          <p className="text-xl text-gray-500 max-w-xl leading-relaxed">
            Experience world-class healthcare with a personal touch. From digital consultations to complex surgeries, we're with you every step.
          </p>

          {/* Clean Action Bar */}
          <div className="flex flex-col md:flex-row items-center gap-4 bg-white p-3 rounded-[2.5rem] shadow-xl shadow-blue-900/5 max-w-2xl border border-gray-50">
            <div className="flex-1 flex items-center gap-3 px-4 w-full border-b md:border-b-0 md:border-r border-gray-100 pb-3 md:pb-0">
              <Search className="text-[#00c6ab]" size={22} />
              <input 
                type="text" 
                placeholder="Find your specialist..." 
                className="w-full bg-transparent outline-none text-[#1e3a5f] font-semibold placeholder:text-gray-300"
              />
            </div>
            <button className="w-full md:w-auto px-10 py-4 bg-[#1e3a5f] text-white rounded-[2rem] font-bold hover:bg-[#00c6ab] transition-all duration-300 flex items-center justify-center gap-2 group">
              Find Doctor <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Social Proof Labels */}
          <div className="flex flex-wrap items-center gap-8">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-[#00c6ab]" size={20} />
              <span className="text-sm font-bold text-[#1e3a5f]/60 uppercase tracking-widest">ISO 9001 Certified</span>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="#fbbf24" color="#fbbf24" />
              ))}
              <span className="ml-2 text-sm font-bold text-[#1e3a5f]">4.9 (12k Reviews)</span>
            </div>
          </div>
        </div>

        {/* --- RIGHT VISUALS (5 Cols) --- */}
        <div className="lg:col-span-5 relative">
          
          {/* Main Rounded Image */}
          <div className="relative rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(30,58,95,0.2)] border-[12px] border-white">
            <img 
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG9zcGl0YWx8ZW58MHx8MHx8fDA%3D" 
              alt="Medical Professional" 
              className="w-full h-[600px] object-cover"
            />
            {/* Glass Overlay on Image */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/40 to-transparent"></div>
          </div>

          {/* Interactive Floating Card: Video Consult */}
          <div className="absolute -left-12 top-1/3 bg-white/80 backdrop-blur-xl p-5 rounded-3xl shadow-2xl border border-white flex flex-col items-center gap-3 animate-pulse-slow">
            <div className="w-14 h-14 bg-[#00c6ab] text-white rounded-2xl flex items-center justify-center shadow-lg shadow-[#00c6ab]/40">
              <Video size={28} />
            </div>
            <div className="text-center">
              <p className="text-[10px] font-black uppercase text-[#00c6ab] tracking-widest">Live Now</p>
              <p className="text-sm font-bold text-[#1e3a5f]">Virtual Visit</p>
            </div>
          </div>

          {/* Info Card: Success Rate */}
          <div className="absolute -right-6 bottom-12 bg-[#1e3a5f] p-6 shadow-2xl text-white">
            <p className="text-4xl font-black mb-1">98%</p>
            <p className="text-[10px]  uppercase opacity-60 tracking-[0.2em] leading-tight">Patient <br /> Success Rate</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HealthcareHeroV3;