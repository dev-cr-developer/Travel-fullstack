"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import EnquiryForm from '../../Shared/Form';
import { ShieldCheck, Zap, Star, MapPin } from 'lucide-react';

const sliderImages = [
  "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?auto=format&fit=crop&q=80",
];

const TravelHeroSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 7000); 
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-[#1a2b48]">
   
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
           
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            // Slow duration for a professional 'dissolve' effect
            transition={{ duration: 2.5, ease: "linear" }} 
            className="absolute inset-0"
          >
       
            <div className="absolute inset-0 bg-black/40 z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1a2b48]/90 via-[#1a2b48]/20 to-transparent z-10" />
            
            <motion.img 
              src={sliderImages[currentSlide]} 
              alt="Travel Destination" 
              className="w-full h-full object-cover"
              // Slow zoom effect (Ken Burns effect)
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 7, ease: "easeOut" }}
            />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="lg:col-span-7 space-y-8"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white">
              <Star size={14} className="text-[#ff5722] fill-[#ff5722]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Top Rated DMC for Himachal & Beyond</span>
            </div>

            <h1 className="text-6xl md:text-5xl lg:text-6xl font-black text-white leading-[0.9] tracking-tighter">
              EXPLORE <br />
              <span className="text-[#ff5722]">UNSEEN</span> WORLD.
            </h1>

            <p className="text-lg md:text-xl text-white/80 max-w-xl leading-relaxed font-medium">
              Ditch the ordinary. Experience bespoke luxury tours and curated adventures with India’s most trusted travel partner.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-white/90">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-[#ff5722]"><ShieldCheck size={20} /></div>
              <span className="text-sm font-bold">Safe & Verified</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-white/10 backdrop-blur-md"><Zap size={20} className="text-[#ff5722]" /></div>
              <span className="text-sm font-bold">Instant Booking</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-white/10 backdrop-blur-md"><MapPin size={20} className="text-[#ff5722]" /></div>
              <span className="text-sm font-bold">Local Experts</span>
            </div>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="lg:col-span-5"
        >
           <div>
              <EnquiryForm />
           </div>
        </motion.div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:block">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-[#ff5722] rounded-full" 
          />
        </div>
      </div>
    </section>
  );
};

export default TravelHeroSlider;