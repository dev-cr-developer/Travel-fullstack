"use client";

import React from 'react';
import { Star, Quote, ArrowRight, MapPin, CheckCircle } from 'lucide-react';

const testimonialData = [
  {
    id: 1,
    name: "James Anderson",
    location: "New York, USA",
    trip: "Himalayan Trek",
    avatar: "https://i.pravatar.cc/150?u=james",
    text: "The expedition was life-changing. Every detail from the base camp setup to the local sherpa guides was handled with extreme professionalism. Truly a 5-star experience!",
    rating: 5
  },
  {
    id: 2,
    name: "Sarah Miller",
    location: "Sydney, Australia",
    trip: "Bali Getaway",
    avatar: "https://i.pravatar.cc/150?u=sarah",
    text: "I’ve never had such a seamless booking experience. They curated a private villa stay that wasn't even listed on major sites. The local insights were invaluable.",
    rating: 5
  },
  {
    id: 3,
    name: "Elena Petrova",
    location: "Berlin, Germany",
    trip: "Safari Adventure",
    avatar: "https://i.pravatar.cc/150?u=elena",
    text: "Seeing the Big Five up close was breathtaking. The 24/7 support gave me peace of mind throughout my solo journey across Africa. Highly recommended!",
    rating: 5
  }
];

const TravelTestimonials = () => {
  return (
    <section className="bg-[#FAF9F6] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Content - Sticky on Desktop */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8 h-fit">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-8 h-[2px] bg-orange-500"></span>
                <span className="text-orange-600 font-bold text-xs uppercase tracking-[0.3em]">
                  Real Stories
                </span>
              </div>
              <h2 className="text-5xl md:text-6xl lg:text-5xl  text-[#0a4d68] leading-tight">
                What Our <br /> 
                <span className="text-orange-500 font-medium">Global</span> Explorers Say
              </h2>
            </div>
            
            <p className="text-gray-600 text-lg leading-relaxed">
              Join over 15,000+ happy travelers who explored the world with us. 
              Our commitment to quality and authentic experiences is reflected in every story.
            </p>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img key={i} src={`https://i.pravatar.cc/100?img=${i+20}`} className="w-12 h-12 rounded-full border-4 border-white shadow-sm" alt="user" />
                ))}
                <div className="w-12 h-12 rounded-full bg-orange-500 border-4 border-white flex items-center justify-center text-white text-xs font-bold">
                  15k+
                </div>
              </div>
              <div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#f97316" className="text-orange-500" />)}
                </div>
                <p className="text-[#0a4d68] font-bold text-sm mt-1">Trustpilot Rated 4.9/5</p>
              </div>
            </div>

            <button className="flex items-center gap-3 text-[#0a4d68] font-bold text-lg group">
              Read all reviews 
              <span className="p-2 bg-white rounded-full shadow-md group-hover:bg-orange-500 group-hover:text-white transition-all">
                <ArrowRight size={20} />
              </span>
            </button>
          </div>
          <div className="lg:col-span-7 space-y-12">
            {testimonialData.map((item, index) => (
              <div 
                key={item.id} 
                style={{ top: `${100 + (index * 20)}px` }} 
                className="sticky bg-white p-8 md:p-10 rounded-[2.5rem] shadow-[0_-10px_40px_rgba(0,0,0,0.08)] border border-gray-100 hover:border-orange-200 transition-all duration-500 group"
              >
                <div className="flex flex-col md:flex-row justify-between gap-6">
                  <div className="space-y-4 flex-1">
                    <div className="bg-orange-50 text-orange-600 px-4 py-1 rounded-full text-xs font-bold inline-flex items-center gap-2">
                      <MapPin size={12} /> {item.trip}
                    </div>
                    
                    <Quote className="text-orange-500/20 group-hover:text-orange-500/40 transition-colors" size={48} />
                    
                    <p className="text-xl md:text-2xl text-[#0a4d68] ">
                      "{item.text}"
                    </p>

                    <div className="flex items-center gap-4 pt-4">
                      <img 
                        src={item.avatar} 
                        alt={item.name} 
                        className="w-14 h-14 rounded-2xl object-cover shadow-lg border-2 border-white"
                      />
                      <div>
                        <h4 className="font-extrabold text-[#0a4d68] text-lg flex items-center gap-2">
                          {item.name} <CheckCircle size={16} className="text-blue-500" fill="currentColor" />
                        </h4>
                        <p className="text-gray-400 text-sm">{item.location}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Rating Badge */}
                  <div className="hidden md:flex flex-col items-center justify-center bg-[#0a4d68] text-white px-6 py-8 rounded-3xl h-fit border-b-4 border-orange-500">
                    <span className="text-3xl ">5.0</span>
                    <div className="flex gap-1 mt-2">
                      {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="#f97316" className="text-orange-500" />)}
                    </div>
                    <p className="text-[10px] uppercase tracking-tighter mt-2 opacity-60 font-bold">Verified User</p>
                  </div>
                </div>
              </div>
            ))}
            <div className="h-20 lg:h-40"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TravelTestimonials;