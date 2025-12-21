"use client";

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Bed, Users, Maximize, Hospital, Stethoscope, TestTube, Pill, Activity } from 'lucide-react';

// Healthcare Content Data
const healthcareData = [
  {
    id: 1,
    category: 'Clinics',
    title: "Luxury Suite Clinic",
    location: "Los Angeles City, CA, USA",
    beds: 12,
    staff: 16,
    sqft: 1200,
    price: "$820,000",
    image: "https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg",
  },
  {
    id: 2,
    category: 'Laboratories',
    title: "Three Room Laboratory",
    location: "Los Angeles City, CA, USA",
    beds: 20,
    staff: 30,
    sqft: 1200,
    price: "$820,000",
    image: "https://images.pexels.com/photos/6612644/pexels-photo-6612644.jpeg",
  },
  {
    id: 3,
    category: 'Hospitals',
    title: "Gorgeous General Hospital",
    location: "Los Angeles City, CA, USA",
    beds: 23,
    staff: 34,
    sqft: 1200,
    price: "$820,000",
    image: "https://images.pexels.com/photos/3825539/pexels-photo-3825539.jpeg",
  }
];

const tabs = [
  { id: 'all', label: 'For Sale', icon: <Activity size={18} /> },
  { id: 'Clinics', label: 'Clinics', icon: <Stethoscope size={18} /> },
  { id: 'Laboratories', label: 'Laboratories', icon: <TestTube size={18} /> },
  { id: 'Hospitals', label: 'Hospitals', icon: <Hospital size={18} /> },
  { id: 'Pharmacies', label: 'Pharmacies', icon: <Pill size={18} /> },
];

export default function Featured() {
  const [activeTab, setActiveTab] = useState('all');

  // Filter Logic
  const filteredData = useMemo(() => {
    return activeTab === 'all' 
      ? healthcareData 
      : healthcareData.filter(item => item.category === activeTab);
  }, [activeTab]);

  return (
    <div className="bg-[#f2f4f1] min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10">
          <span className="bg-[#d5e3db] text-[#3d5a5a] px-4 py-1.5 rounded-md text-sm font-bold uppercase tracking-wider">
            Featured Properties
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#1a1a1a] mt-6">
            Our Featured Properties
          </h1>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all duration-300 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#0f3d3e] text-white shadow-xl scale-105'
                  : 'bg-[#dae3de] text-[#4a5568] hover:bg-[#cedbd5]'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Animated Property Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredData.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-transparent hover:border-emerald-100"
              >
                {/* Image Section */}
                <div className="relative h-[280px] w-full group">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-white text-black text-[10px] font-black px-3 py-1.5 rounded-sm">FEATURED</span>
                    <span className="bg-white text-black text-[10px] font-black px-3 py-1.5 rounded-sm">FOR SALE</span>
                  </div>
                  {/* Dots exactly like the design */}
                  <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/50"></span>
                    <span className="h-2 w-2 rounded-full bg-white/50"></span>
                    <span className="h-2 w-2 rounded-full bg-white"></span>
                    <span className="h-2 w-2 rounded-full bg-[#f6c000]"></span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-[#1a1a1a] mb-1">{item.title}</h3>
                  <p className="text-[#718096] text-sm mb-6">{item.location}</p>

                  <div className="flex justify-between items-center py-5 border-y border-gray-100 mb-8">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Bed size={18} strokeWidth={2.5} />
                      <span className="text-sm font-bold">x{item.beds}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500">
                      <Users size={18} strokeWidth={2.5} />
                      <span className="text-sm font-bold">x{item.staff}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500">
                      <Maximize size={18} strokeWidth={2.5} />
                      <span className="text-sm font-bold">{item.sqft} sq</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="bg-[#cddc39] text-[#1a1a1a] px-6 py-2.5 rounded-lg font-black text-lg">
                      {item.price}
                    </div>
                    <button className="p-3 rounded-full bg-[#dce7e1] text-[#2d4a4b] hover:bg-[#2d4a4b] hover:text-white transition-colors cursor-pointer">
                      <Heart size={22} fill="currentColor" fillOpacity={0} className="hover:fill-current" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}