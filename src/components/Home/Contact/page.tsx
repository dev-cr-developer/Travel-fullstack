import React from 'react';
import { Phone, Calendar, ClipboardList } from 'lucide-react';

const HealthcareInfoCards = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 shadow-2xl overflow-hidden rounded-sm">
        
        {/* Card 1: Emergency Cases */}
        <div className="bg-[#1e3a5f] text-white p-10 flex flex-col justify-between transition-transform hover:brightness-110 duration-300">
          <div>
            <Phone size={48} className="mb-6 stroke-[1.5]" />
            <h3 className="text-2xl font-bold mb-4">Emergency Cases</h3>
            <p className="text-gray-300 leading-relaxed mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvina
            </p>
          </div>
          <a 
            href="tel:3346527885423" 
            className="bg-white text-[#1e3a5f] w-fit px-6 py-3 rounded-md font-bold flex items-center gap-2 hover:bg-gray-100 transition-colors"
          >
            <Phone size={18} fill="currentColor" />
            334 652 7885423
          </a>
        </div>

        {/* Card 2: Doctor Timetable */}
        <div className="bg-[#1a4f91] text-white p-10 flex flex-col justify-between transition-transform hover:brightness-110 duration-300">
          <div>
            <Calendar size={48} className="mb-6 stroke-[1.5]" />
            <h3 className="text-2xl font-bold mb-4">Doctor Timetable</h3>
            <p className="text-gray-200 leading-relaxed mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvina
            </p>
          </div>
          <button className="bg-[#1fbde1] text-white w-fit px-6 py-3 rounded-md font-bold flex items-center gap-2 hover:bg-[#18a8c9] transition-colors">
            <Phone size={18} fill="currentColor" />
            Discover Table
          </button>
        </div>

        {/* Card 3: Request Appointment */}
        <div className="bg-[#1fbde1] text-white p-10 flex flex-col justify-between transition-transform hover:brightness-110 duration-300">
          <div>
            <ClipboardList size={48} className="mb-6 stroke-[1.5]" />
            <h3 className="text-2xl font-bold mb-4">Request Appointment</h3>
            <p className="text-white/90 leading-relaxed mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvina
            </p>
          </div>
          <button className="bg-white text-[#1fbde1] w-fit px-6 py-3 rounded-md font-bold flex items-center gap-2 hover:bg-gray-100 transition-colors shadow-lg">
            <Phone size={18} fill="currentColor" />
            Make Appointment
          </button>
        </div>

      </div>
    </div>
  );
};

export default HealthcareInfoCards;