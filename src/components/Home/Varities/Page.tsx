"use client";

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const services = [
  { name: 'Cardiology', img: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=400', count: 24 },
  { name: 'Pediatrics', img: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=400', count: 18 },
  { name: 'Orthopedics', img: 'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=400', count: 15 },
  { name: 'Neurology', img: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400', count: 12 },
  { name: 'Dermatology', img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400', count: 20 },
  { name: 'Oncology', img: 'https://images.unsplash.com/photo-1579152276506-2d501485bc71?w=400', count: 10 },
];

const HealthcareServicesSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Responsive: Desktop pe 4 dikhenge, Mobile pe 1
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % services.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + services.length) % services.length);
  };

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-[#00c6ab] font-bold text-sm tracking-widest uppercase">
              Specialties
            </span>
            <h2 className="text-4xl font-bold text-[#1e3a5f] mt-3">
              Our Healthcare Services
            </h2>
            <p className="text-gray-500 mt-4">
              Comprehensive medical care across multiple specialties with world-class experts.
            </p>
          </div>

          {/* Custom Navigation Arrows */}
          <div className="flex gap-3">
            <button 
              onClick={prevSlide}
              className="p-3 border-2 border-gray-100 rounded-full text-[#1e3a5f] hover:bg-[#00c6ab] hover:text-white hover:border-[#00c6ab] transition-all duration-300"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextSlide}
              className="p-3 border-2 border-gray-100 rounded-full text-[#1e3a5f] hover:bg-[#00c6ab] hover:text-white hover:border-[#00c6ab] transition-all duration-300"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Slider Area */}
        <div className="relative">
          <div 
            className="flex transition-transform duration-500 ease-in-out gap-6"
            style={{ transform: `translateX(-${currentIndex * (100 / 4)}%)` }} // Adjusting for 4 items
          >
            {services.map((service, index) => (
              <div 
                key={index} 
                className="min-w-[calc(100%/1)] md:min-w-[calc(100%/3)] lg:min-w-[calc(100%/4.5)] group"
              >
                <div className="bg-gray-50 rounded-2xl p-8 text-center border border-transparent hover:border-[#00c6ab]/20 hover:bg-white hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] transition-all duration-500">
                  
                  {/* Image Container */}
                  <div className="relative w-32 h-32 mx-auto mb-6">
                    <div className="absolute inset-0 bg-[#00c6ab] rounded-full scale-0 group-hover:scale-105 transition-transform duration-500 opacity-10"></div>
                    <img
                      src={service.img}
                      alt={service.name}
                      className="w-full h-full rounded-full object-cover border-4 border-white shadow-md group-hover:rotate-6 transition-transform duration-500"
                    />
                    <div className="absolute -bottom-2 right-0 bg-[#1e3a5f] text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg">
                      {service.count}+ Exp
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[#1e3a5f] mb-1 group-hover:text-[#00c6ab] transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-gray-400 text-xs font-medium uppercase tracking-tighter">
                    Specialists Available
                  </p>

                  <button className="mt-6 text-sm font-bold text-[#1e3a5f] opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2 transition-all duration-300 flex items-center justify-center mx-auto gap-2">
                    View Details <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Progress Bar */}
        <div className="mt-16 w-full h-1 bg-gray-100 rounded-full relative overflow-hidden">
          <div 
            className="absolute h-full bg-[#00c6ab] transition-all duration-500 rounded-full"
            style={{ 
              width: `${((currentIndex + 1) / services.length) * 100}%`,
              left: 0 
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default HealthcareServicesSlider;