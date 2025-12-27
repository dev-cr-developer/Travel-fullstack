"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaChevronDown, FaBars, FaTimes, FaGlobeAmericas } from "react-icons/fa";
import { Plane, CalendarDays, PhoneCall, MapPin, Tent } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const packageCategories = [
    { name: "Domestic Packages", href: "/packages/domestic" },
    { name: "International Packages", href: "/packages/international" },
  ];

  const services = [
    { name: "Flight Booking", href: "/services/flights" },
    { name: "Hotel Booking", href: "/services/hotels" },
    { name: "Visa Services", href: "/services/visa" },
    { name: "Cruise Holidays", href: "/services/cruise" },
    { name: "Car Rental", href: "/services/car-rental" },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 inset-x-0 z-[100] transition-all duration-500 ${
          scrolled 
            ? "bg-white/95 backdrop-blur-xl shadow-md py-3" 
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between">
            
            {/* --- LOGO --- */}
<Link href="/" className="flex items-center group">
  <div className="relative w-14 h-14 md:w-16 md:h-16 transition-transform duration-300 group-hover:scale-110">
    <Image 
      src="/shared/logo.png" 
      alt="The Travllor Logo"
      fill
      priority
      className="object-contain" 
      sizes="(max-width: 768px) 56px, 64px"
    />
  </div>
</Link>

            {/* --- DESKTOP NAVIGATION --- */}
            <nav className="hidden lg:flex items-center space-x-8">
              <Link href="/" className="text-sm font-bold uppercase tracking-widest text-white hover:text-[#ff5722] transition-all">Home</Link>
              
              {/* Packages Dropdown */}
              <div className="relative group">
                <button className="flex items-center gap-1.5 text-sm font-bold uppercase tracking-widest text-white group-hover:text-[#ff5722] transition-all">
                  Packages <FaChevronDown size={10} className="group-hover:rotate-180 transition-transform" />
                </button>
                <div className="absolute top-full -left-4 mt-4 w-60 bg-white rounded-2xl shadow-xl border border-gray-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 overflow-hidden">
                  <div className="p-2">
                    {packageCategories.map((item) => (
                      <Link key={item.name} href={item.href} className="flex items-center gap-3 px-4 py-3 text-sm text-black  hover:bg-[#ff5722]/5 hover:text-[#ff5722] rounded-xl  transition-all">
                        <MapPin size={14} className="opacity-50" /> {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Services Dropdown */}
              <div className="relative group">
                <button className="flex items-center gap-1.5 text-sm font-bold uppercase tracking-widest text-white group-hover:text-[#ff5722] transition-all">
                  Services <FaChevronDown size={10} className="group-hover:rotate-180 transition-transform" />
                </button>
                <div className="absolute top-full -left-4 mt-4 w-60 bg-white rounded-2xl shadow-xl border border-gray-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 overflow-hidden">
                  <div className="p-2">
                    {services.map((service) => (
                      <Link key={service.name} href={service.href} className="flex items-center gap-3 px-4 py-3 text-sm text-[#1a2b48] hover:bg-[#ff5722]/5 hover:text-[#ff5722] rounded-xl transition-all">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#ff5722]" /> {service.name}
                      </Link>
                    ))}
                    <div className="border-t mt-2 pt-2">
                       <Link href="/services" className="px-4 py-2 text-xs text-[#ff5722] font-black uppercase block hover:underline">View All Services</Link>
                    </div>
                  </div>
                </div>
              </div>

              <Link href="/about" className="text-sm font-bold uppercase tracking-widest text-white hover:text-[#ff5722] transition-all">Our Story</Link>
              <Link href="/contact" className="text-sm font-bold uppercase tracking-widest text-white hover:text-[#ff5722] transition-all">Contact</Link>
            </nav>

            <div className="hidden lg:flex items-center gap-6">
              <a href="tel:+91XXXXXXXXXX" className="flex items-center gap-2 text-white hover:text-[#ff5722] transition-colors">
                <div className="p-2 bg-[#ff5722]/10 rounded-full">
                  <PhoneCall size={18} className="text-blue-500" />
                </div>
                <span className="text-sm text-white font-black">+91 98765 43210</span>
              </a>
              
              <Link 
                href="/get-quote" 
                className="bg-[#1a2b48] text-white px-8 py-3.5 rounded-2xl text-sm shadow-xl shadow-[#1a2b48]/20 hover:bg-[#0d1726] hover:-translate-y-1 transition-all flex items-center gap-2 active:scale-95"
              >
                <CalendarDays size={18} /> Get a Quote
              </Link>
            </div>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-3 rounded-xl bg-gray-100 text-[#1a2b48]"
            >
              {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* --- MOBILE SIDEBAR DRAWER --- */}
      <div 
        className={`fixed inset-0 bg-[#1a2b48]/60 backdrop-blur-md z-[110] lg:hidden transition-opacity duration-500 ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setMenuOpen(false)}
      />

      <aside 
        className={`fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white z-[120] lg:hidden transition-transform duration-500 ease-[cubic-bezier(0.4, 0, 0.2, 1)] transform ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        } shadow-2xl`}
      >
        <div className="flex flex-col h-full p-8 pt-24 overflow-y-auto">
          <nav className="flex flex-col gap-6">
            <Link href="/" onClick={() => setMenuOpen(false)} className="text-2xl font-black text-[#1a2b48]">Home</Link>
            
            <div className="space-y-4">
               <p className="text-[10px] font-bold uppercase tracking-widest text-[#ff5722]">Tour Packages</p>
               {packageCategories.map(item => (
                 <Link key={item.name} href={item.href} onClick={() => setMenuOpen(false)} className="block text-lg font-bold text-[#1a2b48]/80 hover:text-[#ff5722]">{item.name}</Link>
               ))}
            </div>

            <div className="h-[1px] bg-gray-100 w-full" />

            <div className="space-y-4">
               <p className="text-[10px] font-bold uppercase tracking-widest text-[#ff5722]">Our Services</p>
               <div className="grid grid-cols-1 gap-3">
                {services.slice(0, 4).map(s => (
                  <Link key={s.name} href={s.href} onClick={() => setMenuOpen(false)} className="text-base font-bold text-[#1a2b48]/60">{s.name}</Link>
                ))}
                <Link href="/services" onClick={() => setMenuOpen(false)} className="text-base font-bold text-[#ff5722]">All Services →</Link>
               </div>
            </div>
          </nav>

          <div className="mt-auto pt-8 space-y-4">
            <Link 
              href="/get-quote" 
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-3 w-full bg-[#ff5722] text-white py-5 rounded-2xl shadow-lg shadow-[#ff5722]/30"
            >
              <Plane size={20} /> Plan My Trip
            </Link>
            <div className="flex items-center justify-center gap-2 text-gray-500 font-bold text-xs uppercase">
              <PhoneCall size={14} /> Support: +91 98765 43210
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}