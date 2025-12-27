"use client";

import React from "react";
import { ArrowUpRight, CheckCircle2, Globe, Compass, MapPin, Sparkles } from "lucide-react";

const AboutSectionNew = () => {
  return (
    <section className="py-24 bg-[#fcfaf8] overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 relative h-[600px] md:h-[700px]">
            
            <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-orange-200/40 rounded-full blur-[100px] -z-10" />

        
            <div className="absolute top-0 left-0 w-48 md:w-64 bg-white p-3 pb-12 shadow-2xl rotate-[-6deg] z-20 border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=500" 
                className="w-full h-40 md:h-56 object-cover" 
                alt="Mountains"
              />
            </div>

            <div className="absolute top-12 right-10 w-48 md:w-64 bg-white p-3 pb-12 shadow-2xl rotate-[4deg] z-10 border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500" 
                className="w-full h-40 md:h-56 object-cover" 
                alt="Beach"
              />
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-64 md:w-80 bg-white p-4 pb-16 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] rotate-[-2deg] z-30 border border-gray-50">
              <img 
                src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800" 
                className="w-full h-72 md:h-96 object-cover" 
                alt="Main Destination"
              />
              <div className="absolute bottom-4 left-6">
                <p className="font-handwriting text-2xl text-slate-700">Explore Himachal</p>
              </div>
            </div>

            <div className="absolute bottom-24 left-0 md:-left-10 bg-[#ff5722] text-white p-6 rounded-2xl shadow-2xl z-40 transform -rotate-12">
              <p className="text-4xl font-black">10+</p>
              <p className="text-[10px] font-bold uppercase tracking-widest leading-tight">Years of <br />Exploration</p>
            </div>

        
            <div className="absolute top-1/2 right-0 md:-right-4 bg-white p-4 rounded-2xl shadow-xl z-40 border border-slate-50 flex flex-col items-center gap-2">
               <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?img=${i+15}`} className="w-8 h-8 rounded-full border-2 border-white shadow-sm" alt="user" />
                  ))}
               </div>
               <p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter text-center">Loved by <br /><span className="text-[#ff5722]">15k+ Travelers</span></p>
            </div>
          </div>
          <div className="lg:col-span-6 space-y-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white rounded-full shadow-sm border border-slate-100">
                <Sparkles size={14} className="text-[#ff5722]" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Our Story & Vision</span>
              </div>

              <h2 className="text-5xl md:text-5xl lg:text-5xl font-black text-[#1a2b48] leading-[0.9] tracking-tighter">
                Discover the World <br />
                With The <span className="text-[#ff5722]">Travllor</span>
              </h2>

              <p className="text-slate-500 text-lg leading-relaxed max-w-xl">
                We craft life-defining memories with local expertise and international standards. 
                Whether it's the hidden valleys of Himachal or the luxury of Dubai, we guide 
                you every step of the way.
              </p>
            </div>

            {/* Grid Features */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Himachal DMC Expert', icon: <MapPin size={20} /> },
                { label: 'Global Curated Tours', icon: <Globe size={20} /> },
                { label: '24/7 Ground Support', icon: <Compass size={20} /> },
                { label: 'Best Price Match', icon: <CheckCircle2 size={20} /> },
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-5  rounded-2xl border border-slate-50 shadow-sm flex gap-3 group hover:border-[#ff5722]/30 transition-all">
                  <div className="text-[#ff5722] group-hover:scale-110 transition-transform">{item.icon}</div>
                  <p className="text-sm text-[#1a2b48]">{item.label}</p>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-12 py-4 border-y border-slate-100">
               <div>
                  <h4 className="text-3xl font-black text-[#1a2b48]">500+</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Destinations</p>
               </div>
               <div>
                  <h4 className="text-3xl font-black text-[#1a2b48]">12K</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tour Plans</p>
               </div>
               <div>
                  <h4 className="text-3xl font-black text-[#1a2b48]">98%</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Happy Guests</p>
               </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-8">
              <button className="bg-[#1a2b48] cursor-pointer text-white px-10 py-5 rounded-full font-bold shadow-2xl hover:bg-[#0d1726] transition-all flex items-center gap-3">
                Explore Our Packages <ArrowUpRight size={20} />
              </button>
              
              <button className="flex items-center gap-3 group">
                <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-[#ff5722] group-hover:text-white group-hover:border-[#ff5722] transition-all">
                  <Compass size={20} className="group-hover:rotate-45 transition-transform" />
                </div>
                <span className="text-sm font-black text-[#1a2b48] uppercase tracking-widest">Our Full Story</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSectionNew;