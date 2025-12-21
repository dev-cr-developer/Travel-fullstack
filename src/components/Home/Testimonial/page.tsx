"use client";

import React, { useState } from 'react';
import { Star, Quote, ArrowUpRight, CheckCircle } from 'lucide-react';

const testimonialData = [
  {
    id: 0,
    name: "Sarah Jenkins",
    role: "Post-Surgery Patient",
    image: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG9zcGl0YWx8ZW58MHx8MHx8fDA%3D",
    avatar: "https://i.pravatar.cc/150?u=sarah",
    text: "The orthopedic team was exceptional. From the first consultation to my final rehab session, I felt truly cared for. I'm finally back to hiking thanks to their expertise!"
  },
  {
    id: 1,
    name: "Michael Chen",
    role: "Cardiac Patient",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800",
    avatar: "https://i.pravatar.cc/150?u=michael",
    text: "The level of technology and personal attention here is unmatched. They didn't just treat my symptoms; they took the time to explain my heart health in detail."
  },
  {
    id: 2,
    name: "Elena Rodriguez",
    role: "Mother of Patient",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=800",
    avatar: "https://i.pravatar.cc/150?u=elena",
    text: "As a parent, seeing your child in pain is hard. The pediatric staff made us feel like family. Their kindness made a scary situation much easier for us."
  }
];

const PatientTestimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = testimonialData[activeIndex];

  return (
    <section className="bg-gray-50 py-24 px-6 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header - Matching previous sections */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-10 h-[2px] bg-[#00c6ab]"></span>
              <span className="text-[#00c6ab] font-bold text-xs uppercase tracking-[0.2em]">
                Testimonials
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1e3a5f] leading-tight">
              What Our <span className="text-[#00c6ab]">Patients</span> Say About Us
            </h2>
          </div>
          <button className="bg-[#1e3a5f] text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-[#152a45] transition-all flex items-center gap-2 active:scale-95">
            View All Stories <ArrowUpRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Dynamic Image with Experience Badge */}
          <div className="lg:col-span-5 relative group">
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl h-[500px] border-8 border-white">
              <img 
                src={active.image} 
                alt="Healthcare" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            {/* Trust Badge */}
            <div className="absolute -bottom-6 -left-6 bg-[#00c6ab] text-white p-6 rounded-2xl shadow-xl hidden md:block">
              <div className="flex items-center gap-2">
                 <CheckCircle size={20} />
                 <span className="text-xs font-bold uppercase tracking-widest">Verified Success</span>
              </div>
            </div>
          </div>

          {/* Right Side: Content Area */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white p-10 md:p-14 rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.04)] border border-gray-50 relative">
              <Quote className="absolute top-10 right-10 text-[#00c6ab]/10" size={80} />
              
              {/* Rating */}
              <div className="flex gap-1 mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="#fbbf24" color="#fbbf24" />
                ))}
              </div>

              <p className="text-xl md:text-2xl text-[#1e3a5f] leading-relaxed font-medium mb-10 italic">
                "{active.text}"
              </p>

              {/* Patient Info & Navigation */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-4">
                  <img 
                    src={active.avatar} 
                    className="w-16 h-16 rounded-full border-4 border-[#00c6ab]/20 object-cover" 
                    alt={active.name} 
                  />
                  <div>
                    <h4 className="font-bold text-[#1e3a5f] text-lg">{active.name}</h4>
                    <p className="text-[#00c6ab] font-bold text-xs uppercase tracking-wider">{active.role}</p>
                  </div>
                </div>

                {/* Avatar Clickables as Pagination */}
                <div className="flex gap-3">
                  {testimonialData.map((item, index) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveIndex(index)}
                      className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-all duration-300 
                        ${activeIndex === index ? 'border-[#00c6ab] scale-110 ring-4 ring-[#00c6ab]/10' : 'border-gray-200 grayscale opacity-50 hover:opacity-100 hover:grayscale-0'}`}
                    >
                      <img src={item.avatar} alt="nav" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Google Review Footer */}
            <div className="flex items-center gap-4 px-6">
               <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_衛生_%28Google_Search%29_Logo.svg" className="w-6" alt="Google" />
               <p className="text-sm text-gray-400 font-medium">
                 Average Patient Rating <span className="text-[#1e3a5f] font-bold">4.9/5.0</span> based on 2,500+ reviews.
               </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PatientTestimonials;