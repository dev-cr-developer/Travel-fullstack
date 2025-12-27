"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Compass, PhoneCall, Plane, MapPin } from 'lucide-react';

const faqData = [
  {
    question: "How do I customize a holiday package?",
    answer: "Building your dream trip is easy! Once you select a base package, you can add or remove activities, upgrade hotels, and change dates through our 'Customize' dashboard or by speaking with our travel experts."
  },
  {
    question: "What is your cancellation and refund policy?",
    answer: "We offer 'Flexi-Travel' on most bookings. Cancellations made 15 days before departure are eligible for a 90% refund. For peak season bookings, policies may vary based on airline and hotel terms."
  },
  {
    question: "Do you provide international visa assistance?",
    answer: "Yes, we have a dedicated Visa Wing. We assist with documentation, appointment scheduling, and interview preparation for over 50+ countries including USA, UK, Schengen, and Dubai."
  },
  {
    question: "Are flights included in the package prices?",
    answer: "By default, our 'Land-Only' packages exclude flights. However, you can toggle the 'Include Flights' option to see real-time airfares from your home city to the destination."
  },
  {
    question: "What happens if my flight is delayed or cancelled?",
    answer: "Our 24/7 On-Trip Support team monitors your journey. If a disruption occurs, we help rearrange your airport transfers and hotel check-ins at no extra coordination cost."
  }
];

const TravelFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-[#f8fbff] font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 sticky top-10"
          >
            <div className="flex items-center gap-2 mb-4">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                <Compass className="text-orange-500" size={24} />
              </motion.div>
              <span className="text-orange-500 font-black text-xs uppercase tracking-[0.3em]">Help Center</span>
            </div>
            
            <h2 className="text-5xl lg:text-4xl  text-slate-900 leading-[1.1] mb-6">
              Your Journey <br />
              Starts With <span className="text-blue-600">Answers.</span>
            </h2>
            
            <p className="text-slate-500 text-lg max-w-md mb-10">
              Planning a trip can be overwhelming. We've simplified the most common questions to keep your focus on the adventure.
            </p>

            {/* Support Card with Glassmorphism */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-[2.5rem] text-white relative shadow-2xl shadow-blue-200"
            >
              <div className="absolute right-[-20px] top-[-20px] text-white/10 rotate-12">
                <Plane size={180} />
              </div>
              
              <div className="relative z-10">
                <h4 className="text-2xl font-bold mb-3">Need a Custom Itinerary?</h4>
                <p className="text-blue-100/80 text-sm mb-8 leading-relaxed">
                  Our destination specialists are ready to craft a unique experience just for you.
                </p>
                <button className="flex cursor-pointer items-center gap-3 bg-white text-blue-700 hover:bg-orange-500 hover:text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-wider transition-all shadow-lg active:scale-95">
                  <PhoneCall size={18} /> Talk to an Expert
                </button>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side: Animated Accordions */}
          <div className="lg:col-span-7 space-y-5">
            {faqData.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`group rounded-[2rem] border-2 transition-all duration-500 ${
                    isOpen 
                      ? 'border-blue-500 bg-white shadow-xl shadow-blue-100' 
                      : 'border-slate-100 bg-white hover:border-blue-200'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-7 text-left"
                  >
                    <div className="flex items-start gap-4">
                      <span className={`mt-1 font-bold ${isOpen ? 'text-blue-600' : 'text-slate-300'}`}>
                        0{index + 1}
                      </span>
                      <span className={`text-xl font-bold transition-colors ${isOpen ? 'text-slate-900' : 'text-slate-600'}`}>
                        {faq.question}
                      </span>
                    </div>
                    
                    <motion.div 
                      animate={{ rotate: isOpen ? 180 : 0, backgroundColor: isOpen ? '#2563eb' : '#f1f5f9' }}
                      className={`p-2 rounded-full flex-shrink-0 ${isOpen ? 'text-white' : 'text-slate-400'}`}
                    >
                      {isOpen ? <Minus size={20} strokeWidth={3} /> : <Plus size={20} strokeWidth={3} />}
                    </motion.div>
                  </button>
                  
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                      >
                        <div className="px-16 pb-8 text-slate-500 leading-relaxed text-lg italic">
                          <div className="w-8 h-[2px] bg-blue-100 mb-4" />
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}

            
          </div>

        </div>
      </div>
    </section>
  );
};

export default TravelFAQ;