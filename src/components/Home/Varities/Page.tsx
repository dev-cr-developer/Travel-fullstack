"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  ArrowUpRight,
  Compass,
} from "lucide-react";
const destinations = [
  {
    name: "Shimla",
    img: "https://images.unsplash.com/photo-1657894736581-ccc35d62d9e2?w=500&auto=format&fit=crop&q=60",
    region: "Domestic", // Changed to match your route requirement
    price: "₹9,999",
    properties: 12,
    slug: "shimla-special" 
  },
  {
    name: "Manali",
    img: "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=500&auto=format&fit=crop&q=60",
    region: "Domestic",
    price: "₹12,499",
    properties: 24,
    slug: "manali-adventure"
  },
  {
    name: "Bali",
    img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=500&auto=format&fit=crop&q=60",
    region: "International",
    price: "₹45,999",
    properties: 15,
    slug: "bali-paradise"
  },
  {
    name: "Dubai",
    img: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=500&auto=format&fit=crop&q=60",
    region: "International",
    price: "₹38,000",
    properties: 10,
    slug: "dubai-luxury"
  },
  {
    name: "Kasol",
    img: "https://images.unsplash.com/photo-1612638039814-1a67ea727114?w=500&auto=format&fit=crop&q=60",
    region: "Domestic",
    price: "₹8,500",
    properties: 8,
    slug: "kasol-treks"
  },
  {
    name: "Thailand",
    img: "https://images.unsplash.com/photo-1494949360228-4e9bde560065?w=500&auto=format&fit=crop&q=60",
    region: "International",
    price: "₹29,999",
    properties: 18,
    slug: "thailand-explorer"
  },
];

const TravelDestinationSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % (destinations.length - 2));
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + (destinations.length - 2)) % (destinations.length - 2)
    );
  };

  return (
    <section className="py-24 bg-[#fafbfc] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Compass className="text-[#ff5722] animate-spin-slow" size={20} />
              <span className="text-[#ff5722]  text-xs tracking-[0.3em] uppercase">
                Explore Destinations
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl text-[#1a2b48]  tracking-tight">
              Top Trending <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5722] to-[#ff8a65]">
                Getaways for You
              </span>
            </h2>
          </div>

        
          <div className="flex gap-4">
            <button
              onClick={prevSlide}
              className="group p-4 bg-white border border-slate-100 rounded-2xl text-[#1a2b48] hover:bg-[#1a2b48] hover:text-white transition-all duration-500 shadow-sm"
            >
              <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
            </button>
            <button
              onClick={nextSlide}
              className="group p-4 bg-white border border-slate-100 rounded-2xl text-[#1a2b48] hover:bg-[#1a2b48] hover:text-white transition-all duration-500 shadow-sm"
            >
              <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

       
        <div className="relative">
          <div
            className="flex transition-all duration-700 ease-[cubic-bezier(0.23, 1, 0.32, 1)] gap-8"
            style={{ transform: `translateX(-${currentIndex * (100 / 3.5)}%)` }}
          >
            {destinations.map((place, index) => {
              const routePath = `/packages/${place.region.toLowerCase()}/${place.slug}`;

              return (
                <Link
                  key={index}
                  href={routePath}
                  className="min-w-[85%] md:min-w-[45%] lg:min-w-[28%] group cursor-pointer block"
                >
                  <div className="relative h-[450px]  overflow-hidden bg-white border border-white shadow-xl shadow-slate-200/50 group-hover:-translate-y-2 transition-all duration-500">
                    <img
                      src={place.img}
                      alt={place.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a2b48]/90 via-[#1a2b48]/20 to-transparent" />
                    <div className="absolute top-6 left-6">
                      <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full border border-white/30">
                        {place.region}
                      </span>
                    </div>
                    <div className="absolute top-6 right-6 bg-[#ff5722] text-white px-4 py-2 rounded-2xl shadow-lg">
                      <p className="text-[10px] font-bold uppercase tracking-tighter opacity-80 leading-none">Starting</p>
                      <p className="text-sm font-black">{place.price}</p>
                    </div>

                    {/* Content Area */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 transform group-hover:translate-y-[-10px] transition-transform duration-500">
                      <div className="flex items-center gap-1.5 text-[#ff5722] mb-2">
                        <MapPin size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">
                          {place.properties} Packages Available
                        </span>
                      </div>
                      <h3 className="text-3xl font-black text-white mb-4">
                        {place.name}
                      </h3>

                      <div className="flex items-center cursor-pointer gap-2 bg-white text-[#1a2b48] px-6 py-3 rounded-xl font-bold text-sm shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 w-fit">
                        View Tour <ArrowUpRight size={16} />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="mt-16 flex items-center gap-4">
          <div className="flex-1 h-[2px] bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#ff5722] transition-all duration-500"
              style={{
                width: `${((currentIndex + 1) / (destinations.length - 2)) * 100}%`,
              }}
            />
          </div>
          <div className="text-[10px] font-black text-slate-400 tracking-widest uppercase">
            0{currentIndex + 1} — 0{destinations.length}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 10s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default TravelDestinationSlider;