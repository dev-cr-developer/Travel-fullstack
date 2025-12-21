"use client";

import Image from "next/image";
import React from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="py-24 bg-white overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Column: Stylized Image Grid */}
          <div className="relative">
            {/* Background Decorative Element */}
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-[#00c6ab]/5 rounded-full blur-3xl -z-10"></div>
            
            <div className="flex gap-4 items-end mb-4">
              <div className="relative w-1/3 h-48 rounded-2xl overflow-hidden border-4 border-white shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400" 
                  alt="Laboratory"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative w-2/3 h-64 rounded-2xl overflow-hidden border-4 border-white shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600" 
                  alt="Doctor Consultation"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Main Large Image */}
            <div className="relative w-full h-[450px] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white group">
              <img
                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800" 
                alt="Main Clinic"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              {/* Overlay Badge */}
              <div className="absolute bottom-8 right-8 bg-[#1e3a5f] text-white p-6 rounded-2xl shadow-2xl">
                <p className="text-3xl font-black italic">25+</p>
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-80">Years of Trust</p>
              </div>
            </div>

            {/* Floating Patients Badge */}
            <div className="absolute top-1/2 left-0 -translate-x-12 -translate-y-1/2 bg-white p-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] hidden md:block border border-gray-50">
              <p className="text-xs font-bold text-[#1e3a5f] mb-3">Trusted by Patients</p>
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i+10}`} 
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    alt="avatar"
                  />
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-white bg-[#00c6ab] flex items-center justify-center text-[10px] font-bold text-white">
                  15K+
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="space-y-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#00c6ab]/10 rounded-full">
                <span className="w-2 h-2 bg-[#00c6ab] rounded-full animate-pulse"></span>
                <span className="text-[#00c6ab] text-xs font-bold uppercase tracking-widest">About MedCare</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl text-[#1e3a5f] leading-tight">
                Your Health Is Our <br /> 
                <span className="text-[#00c6ab]">First Priority</span>
              </h2>
              
              <p className="text-gray-500 text-lg leading-relaxed">
                We combine world-class medical expertise with the most advanced technology 
                to provide you with the care you deserve. Our facility is designed to 
                be a place of healing and comfort.
              </p>

              {/* Checklist for more clean look */}
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {['Advanced Technology', 'Expert Specialists', '24/7 Support', 'Personalized Care'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[#1e3a5f] font-semibold text-sm">
                    <CheckCircle2 size={18} className="text-[#00c6ab]" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Stats Section - Modern Cards */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 transition-colors hover:border-[#00c6ab]/30">
                <h3 className="text-3xl font-black text-[#1e3a5f]">250+</h3>
                <p className="text-[10px] font-bold text-gray-400 uppercase mt-1">Doctors</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 transition-colors hover:border-[#00c6ab]/30">
                <h3 className="text-3xl font-black text-[#1e3a5f]">15K</h3>
                <p className="text-[10px] font-bold text-gray-400 uppercase mt-1">Surgeries</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 transition-colors hover:border-[#00c6ab]/30">
                <h3 className="text-3xl font-black text-[#1e3a5f]">99%</h3>
                <p className="text-[10px] font-bold text-gray-400 uppercase mt-1">Success</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-6 pt-6 items-center">
              <button className="bg-[#1e3a5f] text-white px-8 py-4 rounded-xl font-bold shadow-xl hover:bg-[#152a45] hover:-translate-y-1 transition-all flex items-center gap-3 active:scale-95">
                Explore Services <ArrowUpRight size={20} />
              </button>
              
              <button className="text-[#1e3a5f] font-bold flex items-center gap-2 group">
                <span className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-[#00c6ab] group-hover:text-white transition-all">
                  <ArrowUpRight size={20} />
                </span>
                View Reports
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;