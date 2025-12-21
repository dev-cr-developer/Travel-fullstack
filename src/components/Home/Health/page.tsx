"use client"

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Users, Clock, Heart, MapPin, Stethoscope, Star } from 'lucide-react';

const healthcareData = [
  {
    id: 1,
    category: "Specialized Care",
    status: "Top Rated",
    title: "Advanced Cardiac Center",
    location: "450 Medical Pkwy, Chicago, IL",
    features: ["12 Doctors", "16 Units", "24/7 ER"],
    doctor: "Dr. Alex Roberts",
    price: "$1,200",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800",
    avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100"
  },
  {
    id: 2,
    category: "Neurology",
    status: "Premium",
    title: "Neuroscience Institute",
    location: "89 Skyline Drive, Austin, TX",
    features: ["08 Specialists", "20 Beds", "Robotic Tech"],
    doctor: "Dr. Sarah Chen",
    price: "$2,500",
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800",
    avatar: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100"
  }
];

const HealthCareSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % healthcareData.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + healthcareData.length) % healthcareData.length);

  const current = healthcareData[currentIndex];

  return (
    <section className="py-20 bg-gray-50 font-sans">
      <div className="container mx-auto px-6">
        
        {/* Header - Matching previous components */}
        <div className="text-center mb-16">
          <span className="text-[#00c6ab] font-bold text-sm tracking-widest uppercase">
            Our Premium Facilities
          </span>
          <h2 className="text-4xl font-bold text-[#1e3a5f] mt-3">
            Explore Healthcare Services
          </h2>
          <div className="w-20 h-1 bg-[#00c6ab] mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="max-w-6xl mx-auto relative">
          {/* Navigation Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-12 z-10">
            <button onClick={prevSlide} className="p-3 bg-white border border-gray-200 rounded-full shadow-md hover:bg-[#00c6ab] hover:text-white transition-all">
              <ChevronLeft size={24} />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12 z-10">
            <button onClick={nextSlide} className="p-3 bg-white border border-gray-200 rounded-full shadow-md hover:bg-[#00c6ab] hover:text-white transition-all">
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Main Content Card */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col lg:flex-row">
            
            {/* Left side: Image */}
            <div className="lg:w-1/2 relative h-[350px] lg:h-auto">
              <img 
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-6 left-6 flex gap-2">
                <span className="bg-[#00c6ab] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {current.category}
                </span>
                <span className="bg-[#1e3a5f] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {current.status}
                </span>
              </div>
            </div>

            {/* Right side: Content */}
            <div className="lg:w-1/2 p-10 lg:p-14 flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#fbbf24" color="#fbbf24" />)}
                </div>
                
                <h3 className="text-3xl font-bold text-[#1e3a5f] mb-4">
                  {current.title}
                </h3>
                
                <p className="flex items-center text-gray-500 mb-8">
                  <MapPin size={18} className="mr-2 text-[#00c6ab]" />
                  {current.location}
                </p>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-10">
                  <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <Stethoscope size={16} className="text-[#00c6ab]" />
                    <span className="text-xs font-bold text-[#1e3a5f]">{current.features[0]}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <Users size={16} className="text-[#00c6ab]" />
                    <span className="text-xs font-bold text-[#1e3a5f]">{current.features[1]}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <Clock size={16} className="text-[#00c6ab]" />
                    <span className="text-xs font-bold text-[#1e3a5f]">{current.features[2]}</span>
                  </div>
                </div>
              </div>

              {/* Footer Section */}
              <div className="flex items-center justify-between pt-8 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <img src={current.avatar} className="w-12 h-12 rounded-full border-2 border-[#00c6ab]" alt="Doctor" />
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase font-bold">Specialist</p>
                    <p className="text-sm font-bold text-[#1e3a5f]">{current.doctor}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-400 uppercase font-bold">Starting from</p>
                  <p className="text-2xl font-black text-[#00c6ab]">{current.price}<span className="text-sm font-normal text-gray-400">/visit</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthCareSection;