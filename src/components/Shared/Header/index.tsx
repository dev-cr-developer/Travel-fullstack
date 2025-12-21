"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaChevronDown, FaBars, FaTimes, FaPhoneAlt } from "react-icons/fa";
import { Activity, CalendarDays, PhoneCall } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    { name: "General Checkup", href: "/services/general-checkup" },
    { name: "Specialist Consultation", href: "/services/specialist" },
    { name: "Laboratory Tests", href: "/services/lab-tests" },
    { name: "Emergency Care", href: "/services/emergency" },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 inset-x-0 z-[100] transition-all duration-500 ${
          scrolled 
            ? "bg-white/80 backdrop-blur-xl shadow-sm py-3" 
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between">
            
            {/* --- LOGO --- */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-[#00c6ab] p-2 rounded-xl shadow-lg shadow-[#00c6ab]/20 group-hover:scale-110 transition-transform">
                <Activity size={24} className="text-white" />
              </div>
              <div className="flex flex-col">
                <span className={`text-xl font-black tracking-tighter uppercase leading-none ${scrolled ? 'text-[#1e3a5f]' : 'text-[#1e3a5f]'}`}>
                  MedCare
                </span>
                <span className="text-[10px] font-bold text-[#00c6ab] tracking-[0.2em] uppercase">Premium</span>
              </div>
            </Link>

            {/* --- DESKTOP NAVIGATION --- */}
            <nav className="hidden lg:flex items-center space-x-10">
              {['Home', 'Story', 'Contact'].map((item) => (
                <Link 
                  key={item}
                  href={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '')}`} 
                  className={`text-sm font-bold uppercase tracking-widest transition-all hover:text-[#00c6ab] ${
                    scrolled ? 'text-[#1e3a5f]' : 'text-[#1e3a5f]'
                  }`}
                >
                  {item}
                </Link>
              ))}

              {/* Services Dropdown */}
              <div className="relative group">
                <button className={`flex items-center gap-1.5 text-sm font-bold uppercase tracking-widest transition-all group-hover:text-[#00c6ab] ${
                  scrolled ? 'text-[#1e3a5f]' : 'text-[#1e3a5f]'
                }`}>
                  Services <FaChevronDown size={10} className="group-hover:rotate-180 transition-transform" />
                </button>
                
                {/* Modern Dropdown Menu */}
                <div className="absolute top-full left-0 mt-4 w-64 bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 overflow-hidden">
                  <div className="p-2">
                    {services.map((service) => (
                      <Link
                        key={service.name}
                        href={service.href}
                        className="flex items-center gap-3 px-4 py-3 text-sm text-[#1e3a5f] hover:bg-[#00c6ab]/5 hover:text-[#00c6ab] rounded-xl font-bold transition-all"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-[#00c6ab]/30" />
                        {service.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </nav>

            {/* --- ACTION BUTTONS --- */}
            <div className="hidden lg:flex items-center gap-6">
              <a href="tel:+123456" className="flex items-center gap-2 text-[#1e3a5f] hover:text-[#00c6ab] transition-colors">
                <div className="p-2 bg-[#00c6ab]/10 rounded-full">
                  <PhoneCall size={18} className="text-[#00c6ab]" />
                </div>
                <span className="text-sm font-black">+1 800 MED</span>
              </a>
              
              <Link 
                href="/appointment" 
                className="bg-[#1e3a5f] text-white px-8 py-3.5 rounded-2xl font-bold text-sm shadow-xl shadow-[#1e3a5f]/20 hover:bg-[#152a45] hover:-translate-y-1 transition-all flex items-center gap-2 active:scale-95"
              >
                <CalendarDays size={18} /> Book Now
              </Link>
            </div>

            {/* --- MOBILE TOGGLE --- */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-3 rounded-xl bg-gray-50 text-[#1e3a5f] transition-all active:scale-90"
            >
              {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* --- MOBILE SIDEBAR DRAWER --- */}
      <div 
        className={`fixed inset-0 bg-[#1e3a5f]/40 backdrop-blur-md z-[110] lg:hidden transition-opacity duration-500 ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setMenuOpen(false)}
      />

      <aside 
        className={`fixed top-0 right-0 h-full w-[80%] max-w-sm bg-white z-[120] lg:hidden transition-transform duration-500 ease-[cubic-bezier(0.4, 0, 0.2, 1)] transform ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        } shadow-2xl`}
      >
        <div className="flex flex-col h-full p-8 pt-28">
          <nav className="flex flex-col gap-6">
            {['Home', 'Story', 'Contact'].map((item) => (
              <Link 
                key={item}
                href={`/${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-2xl font-black text-[#1e3a5f] hover:text-[#00c6ab] transition-colors"
              >
                {item}
              </Link>
            ))}
            
            <div className="h-[1px] bg-gray-100 w-full my-4" />
            
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#00c6ab]">Services</p>
            <div className="grid gap-4">
              {services.map(s => (
                <Link 
                  key={s.name} 
                  href={s.href} 
                  onClick={() => setMenuOpen(false)}
                  className="text-lg font-bold text-[#1e3a5f]/60 hover:text-[#1e3a5f]"
                >
                  {s.name}
                </Link>
              ))}
            </div>
          </nav>

          <div className="mt-auto space-y-4">
            <Link 
              href="/appointment" 
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-3 w-full bg-[#1e3a5f] text-white py-5 rounded-[2rem] font-bold shadow-2xl shadow-[#1e3a5f]/30"
            >
              <CalendarDays size={20} /> Book Appointment
            </Link>
            <div className="flex items-center justify-center gap-2 text-gray-400 font-bold text-xs uppercase tracking-tighter">
              <PhoneCall size={14} /> Emergency: +1 800 911
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}