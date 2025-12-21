import React from 'react';
import { CheckCircle2, Play } from 'lucide-react';

const WhyChooseUs = () => {
  const points = [
    "Scientific Skills For Getting A Better Result",
    "Communication Skills To Build A Relationship",
    "A Quick Diagnosis For Fast Results",
    "Reporting Analysis For Better Treatment"
  ];

  return (
    <section className="py-20 px-6 md:px-20 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Image with Video Play Button */}
        <div className="relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800" 
              alt="Medical Professional" 
              className="w-full h-[500px] object-cover"
            />
          </div>
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="w-20 h-20 bg-white text-[#00c6ab] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group">
              <Play fill="currentColor" size={32} className="ml-1" />
            </button>
          </div>

          {/* Experience Badge */}
          <div className="absolute -bottom-6 -right-6 bg-[#00c6ab] text-white p-8 rounded-2xl shadow-xl hidden md:block">
            <div className="text-4xl font-bold">25+</div>
            <div className="text-sm uppercase tracking-wider">Years Of Experience</div>
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="space-y-8">
          <div>
            <span className="text-[#00c6ab] font-bold uppercase tracking-widest text-sm">
              Why Choose Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1e3a5f] mt-3 leading-tight">
              Why Choose Our Best <br /> Healthcare Services
            </h2>
            <p className="text-gray-500 mt-6 leading-relaxed">
              We provide the most full medical services, so every person could have the opportunity to receive qualitative medical help. Our clinic has grown to provide a world-class facility.
            </p>
          </div>

          {/* Points List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {points.map((point, index) => (
              <div key={index} className="flex items-center gap-3 group">
                <CheckCircle2 className="text-[#00c6ab] shrink-0 transition-transform group-hover:scale-110" size={24} />
                <span className="text-[#1e3a5f] font-semibold text-sm">
                  {point}
                </span>
              </div>
            ))}
          </div>

          <button className="bg-[#1e3a5f] hover:bg-[#152a45] text-white px-8 py-4 rounded-lg font-bold transition-all shadow-lg active:scale-95">
            Appointment Now
          </button>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;