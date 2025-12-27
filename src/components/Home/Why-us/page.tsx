import React from 'react';
import { CheckCircle2, Play, ArrowRight } from 'lucide-react';

const TravelAgencySection = () => {
  const points = [
    "Expert Local Guides",
    "Tailored Itineraries",
    "24/7 Support",
    "Sustainable Travel"
  ];

  return (
    <section className="py-24 px-6 md:px-20 bg-gray-50"> 
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <div className="rounded-[40px] overflow-hidden shadow-2xl relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=800" 
              alt="Friends traveling" 
              className="w-full h-[600px] object-cover"
            />
          </div>
        
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <button className="w-24 h-24 bg-[#e65539] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300">
              <Play fill="currentColor" size={40} className="ml-2" />
            </button>
          </div>

          <div className="absolute bottom-10 right-[-20px] bg-[#0a4d68] text-white p-6 rounded-2xl shadow-2xl z-30 hidden md:block border-b-4 border-orange-500">
            <div className="text-4xl font-bold">10+</div>
            <div className="text-sm font-medium opacity-90 leading-tight">Years Of <br /> Exploring</div>
          </div>
        </div>

        <div className="space-y-10">
          <div className="space-y-4">
            <span className="text-[#e65539] font-bold uppercase tracking-widest text-sm border-b-2 border-orange-500 pb-1">
              Why Choose Us
            </span>
            <h2 className="text-5xl md:text-5xl lg:text-5xl  text-[#0a4d68] leading-[1.1]">
              Unlock Unforgettable <br /> Adventures With Us
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed max-w-xl">
              We handcraft unique travel experiences, from curated group tours to personalized solo expeditions, 
              ensuring every journey is seamless, enriching, and memories that last a lifetime.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {points.map((point, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="bg-[#e65539] p-1 rounded-full shadow-lg">
                  <CheckCircle2 className="text-white" size={20} />
                </div>
                <span className="text-[#0a4d68] font-bold text-lg">
                  {point}
                </span>
              </div>
            ))}
          </div>
          <div className="pt-6">
            <button className="bg-[#0a4d68] hover:bg-[#063a4f] text-white px-10 py-5 rounded-xl font-bold text-lg transition-all shadow-xl hover:-translate-y-1 flex items-center gap-3 group">
              Book Your Adventure
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TravelAgencySection;