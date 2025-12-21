"use client";

import React, { useState } from 'react';
import { Plus, Minus, HelpCircle, PhoneCall } from 'lucide-react';

const faqData = [
  {
    question: "How do I book an appointment with a specialist?",
    answer: "You can book an appointment through our website's 'Appointment' button, or by calling our 24/7 helpline. We also offer online consultations for initial checkups."
  },
  {
    question: "Do you accept international medical insurance?",
    answer: "Yes, we partner with most major international insurance providers. Please bring your insurance card and a valid ID during your visit for seamless processing."
  },
  {
    question: "What should I bring for my first consultation?",
    answer: "Please bring your previous medical records, a list of current medications, and any recent lab reports. This helps our doctors understand your health history better."
  },
  {
    question: "Are emergency services available 24/7?",
    answer: "Absolutely. Our emergency department and trauma center are fully operational 24 hours a day, 7 days a week, with senior consultants always on standby."
  },
  {
    question: "How can I access my medical lab reports online?",
    answer: "Once your reports are ready, you will receive an SMS with a secure link. You can also log in to our Patient Portal using your UHID to download all historical reports."
  }
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-24 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Side: Content & Support Card */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-10 h-[2px] bg-[#00c6ab]"></span>
                <span className="text-[#00c6ab] font-bold text-xs uppercase tracking-widest">FAQ's</span>
              </div>
              <h2 className="text-4xl md:text-5xl  text-[#1e3a5f] leading-tight">
                Frequently Asked <br />
                <span className="text-[#00c6ab] font-bold">Questions.</span>
              </h2>
              <p className="text-gray-500 mt-6 text-lg">
                Have questions about our services? We've gathered the most common queries to help you navigate your healthcare journey.
              </p>
            </div>

            {/* Support Box */}
            <div className="bg-[#1e3a5f] p-8 rounded-[2rem] text-white relative overflow-hidden shadow-xl">
              <div className="absolute -right-4 -bottom-4 opacity-10">
                <HelpCircle size={150} />
              </div>
              <h4 className="text-xl  mb-2">Still have questions?</h4>
              <p className="text-blue-100/70 text-sm mb-6">Our dedicated support team is here to help you 24/7 with any medical query.</p>
              <button className="flex items-center gap-3 bg-[#00c6ab] hover:bg-[#00b59c] px-6 py-3 rounded-xl font-bold transition-all active:scale-95">
                <PhoneCall size={18} /> Contact Support
              </button>
            </div>
          </div>

          {/* Right Side: Accordions */}
          <div className="lg:col-span-7 space-y-4">
            {faqData.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index}
                  className={`border rounded-2xl transition-all duration-300 ${
                    isOpen 
                      ? 'border-[#00c6ab] bg-[#00c6ab]/5 shadow-sm' 
                      : 'border-gray-100 bg-gray-50 hover:border-gray-200'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <span className={`text-lg  transition-colors ${isOpen ? 'text-[#1e3a5f]' : 'text-gray-700'}`}>
                      {faq.question}
                    </span>
                    <div className={`p-1 rounded-full transition-all ${isOpen ? 'bg-[#00c6ab] text-white rotate-180' : 'bg-white text-gray-400'}`}>
                      {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                    </div>
                  </button>
                  
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="p-6 pt-0 text-gray-500 leading-relaxed border-t border-[#00c6ab]/10 mt-2">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQSection;