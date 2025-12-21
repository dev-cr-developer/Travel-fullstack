"use client"
import React from 'react';
import { ArrowUpRight, Facebook, Instagram, Linkedin, Youtube, Activity, ShieldCheck, Star } from 'lucide-react';

const HealthcareHero = () => {
  return (
    <div className="w-full font-sans overflow-hidden bg-white">
      {/* Upper Hero Section */}
      <section className="bg-[#1e3a5f] text-white pt-24 pb-44 px-6 md:px-20 relative">
        {/* Background Decorative Circles */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00c6ab] rounded-full blur-[150px] opacity-10 -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-md">
              <Star size={16} className="text-[#00c6ab] fill-[#00c6ab]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#00c6ab]">Top Rated Medical Clinic</span>
            </div>

            <h1 className="text-5xl md:text-7xl leading-[1.1] tracking-tight">
              Your Health Journey <br />
              Starts With <span className="text-[#00c6ab] ">Expert Care</span>
            </h1>
            
            <p className="text-blue-100/70 text-lg max-w-lg leading-relaxed">
              At MedCare, we combine cutting-edge technology with compassionate expertise 
              to ensure your long-term wellness and vitality.
            </p>

            {/* Newsletter Input */}
            <div className="flex flex-col sm:flex-row items-center bg-white rounded-2xl p-2 max-w-md shadow-2xl group focus-within:ring-4 ring-[#00c6ab]/20 transition-all">
              <input 
                type="email" 
                placeholder="Enter email for health tips" 
                className="w-full bg-transparent px-4 py-3 text-[#1e3a5f] font-medium outline-none placeholder:text-gray-400"
              />
              <button className="w-full sm:w-auto bg-[#00c6ab] hover:bg-[#00b59c] text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95">
                Subscribe <ArrowUpRight size={18} />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center gap-6 pt-4">
               <div className="flex items-center gap-2">
                  <ShieldCheck className="text-[#00c6ab]" size={20} />
                  <span className="text-xs font-bold opacity-80 uppercase tracking-tighter">ISO Certified</span>
               </div>
               <div className="h-4 w-[1px] bg-white/20"></div>
               <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                     {[1,2,3].map(i => <div key={i} className="w-6 h-6 rounded-full border-2 border-[#1e3a5f] bg-gray-400"></div>)}
                  </div>
                  <span className="text-xs font-bold opacity-80 uppercase tracking-tighter">15k+ Happy Patients</span>
               </div>
            </div>
          </div>

          {/* Right Image Container */}
          <div className="relative group">
            <div className="absolute inset-0 bg-[#00c6ab] rounded-[3rem] rotate-3 scale-105 opacity-20 blur-2xl group-hover:rotate-6 transition-transform duration-700"></div>
            <div className="relative rounded-[3rem] overflow-hidden border-8 border-white/10 shadow-2xl aspect-[4/5] lg:aspect-auto lg:h-[600px]">
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1000" 
                alt="Modern Healthcare" 
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
              />
            </div>
            
            {/* Floating Experience Box */}
            <div className="absolute -bottom-10 -right-6 md:right-10 bg-white p-8 rounded-3xl shadow-2xl border border-gray-100">
               <p className="text-[#1e3a5f] text-4xl font-black leading-none">25+</p>
               <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-1">Years Expert</p>
            </div>
          </div>
        </div>
      </section>

      {/* Social & Bottom Bar Section */}
      <section className="relative -mt-20 z-20 px-6">
        <div className="max-w-7xl mx-auto bg-[#00c6ab] rounded-[2.5rem] py-10 px-10 md:px-16 flex flex-col lg:flex-row justify-between items-center text-white gap-8 shadow-[0_30px_60px_rgba(0,198,171,0.3)]">
          
          {/* Logo / Brand */}
          <div className="flex items-center gap-3">
            <div className="bg-white text-[#00c6ab] p-3 rounded-2xl shadow-lg">
              <Activity size={28} />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black leading-none tracking-tighter uppercase">healthcare</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-80">Premium Clinic</span>
            </div>
          </div>

          {/* Center Info */}
          <p className="text-center lg:text-left max-w-xs text-sm font-semibold leading-relaxed border-l-0 lg:border-l border-white/30 lg:pl-8">
            Specialized surgery, routine checkups, and 24/7 emergency medical support.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 bg-white/10 p-2 rounded-full backdrop-blur-md border border-white/20">
            <span className="text-[10px] font-bold uppercase ml-4 mr-2 hidden sm:inline">Follow Us</span>
            {[Facebook, Instagram, Linkedin, Youtube].map((Icon, idx) => (
              <button key={idx} className="bg-white text-[#00c6ab] hover:bg-[#1e3a5f] hover:text-white p-3 rounded-full transition-all duration-500 shadow-md">
                <Icon size={18} />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HealthcareHero;