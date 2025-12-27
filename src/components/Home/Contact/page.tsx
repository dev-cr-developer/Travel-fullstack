"use client";

import React from "react";
import { Headset, Compass, Plane, ArrowRight, Sparkles } from "lucide-react";

const TravelActionSection = () => {
  const actions = [
    {
      title: "24/7 Concierge",
      desc: "Real-time on-trip assistance for emergencies and changes.",
      icon: <Headset size={28} />,
      color: "bg-[#1a2b48]",
      btnText: "Call Expert",
      link: "tel:+919876543210",
    },
    {
      title: "Himachal DMC",
      desc: "Direct ground rates and expert local guides for the Himalayas.",
      icon: <Compass size={28} />,
      color: "bg-[#ff5722]",
      btnText: "Get Quote",
      link: "/get-quote",
    },
    {
      title: "Global Visa",
      desc: "Fast-track documentation for over 50+ countries worldwide.",
      icon: <Plane size={28} />,
      color: "bg-[#0f172a]",
      btnText: "Check Status",
      link: "/services/visa",
    },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Aesthetic Blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-50/40 via-transparent to-transparent -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header Text */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
            <Sparkles size={14} className="text-[#ff5722]" />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
              Fast-Track Services
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl  text-[#1a2b48] tracking-tight">
            Travel Planning <span className="text-[#ff5722]">Simplified.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {actions.map((item, idx) => (
            <div
              key={idx}
              className={`group relative p-10 rounded-[2.5rem] border border-slate-100 bg-white transition-all duration-500 hover:-translate-y-4 ${
                idx === 1
                  ? "md:scale-110 md:z-10 shadow-[0_40px_80px_-15px_rgba(255,87,34,0.15)]"
                  : "shadow-[0_30px_60px_-15px_rgba(26,43,72,0.08)]"
              }`}
            >
         
              <div
                className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg transition-transform group-hover:rotate-[10deg]`}
              >
                {item.icon}
              </div>

              {/* Content */}
              <h3 className="text-2xl  text-[#1a2b48] mb-4 tracking-tight">
                {item.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-10 font-medium">
                {item.desc}
              </p>

          
              <a
                href={item.link}
                className="inline-flex items-center gap-2 text-sm font-black text-[#1a2b48] group-hover:text-[#ff5722] transition-colors"
              >
                {item.btnText}{" "}
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-2"
                />
              </a>
              <span className="absolute top-10 right-10 text-6xl font-black text-slate-50 opacity-[0.03] select-none">
                0{idx + 1}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <div className="px-8 py-4 bg-slate-50 rounded-full border border-slate-100 flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Global Support Active
              </span>
            </div>
            <div className="w-[1px] h-4 bg-slate-200" />
            <p className="text-xs font-bold text-[#1a2b48]">
              Average response time:{" "}
              <span className="text-[#ff5722]">14 Minutes</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TravelActionSection;
