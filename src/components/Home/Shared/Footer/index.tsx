"use client";

import Link from "next/link";
import { 
  FaFacebookF, 
  FaInstagram, 
  FaLinkedinIn, 
  FaTwitter, 
  FaYoutube 
} from "react-icons/fa";
import { 
  PhoneCall, 
  Mail, 
  MapPin, 
  ChevronRight, 
  Plane, 
  ArrowUpRight,
  ShieldCheck,
  Globe2
} from "lucide-react";

export default function Footer() {
  const destinationGallery = [
    "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGJhbGl8ZW58MHx8MHx8fDA%3D",
    "https://images.unsplash.com/photo-1558005530-a7958896ec60?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGJhbGl8ZW58MHx8MHx8fDA%3D",
    "https://images.unsplash.com/photo-1532186651327-6ac23687d189?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGJhbGl8ZW58MHx8MHx8fDA%3D",
    "https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dGhhaWxhbmR8ZW58MHx8MHx8fDA%3D",
    "https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dGhhaWxhbmR8ZW58MHx8MHx8fDA%3D",
    "https://images.unsplash.com/photo-1504214208698-ea1916a2195a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHRoYWlsYW5kfGVufDB8fDB8fHww",
  ];

  const quickLinks = [
    { name: "About Our Story", href: "/about" },
    { name: "Special Packages", href: "/packages" },
    { name: "Flight Schedules", href: "/services/flights" },
    { name: "Hotel Partners", href: "/services/hotels" },
    { name: "Travel Insurance", href: "/services/insurance" },
  ];

  return (
    <footer className="bg-[#1a2b48] text-white pt-24 pb-10 relative overflow-hidden">
      {/* Background Accent Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff5722] rounded-full blur-[180px] opacity-10 translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16">
          
          {/* --- 1. BRAND & SOCIALS --- */}
          <div className="lg:col-span-4 space-y-8">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="bg-[#ff5722] p-2 rounded-xl shadow-lg shadow-[#ff5722]/20">
                <Plane size={24} className="text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tighter uppercase leading-none">
                  The Travllor
                </span>
                <span className="text-[10px] font-bold text-[#ff5722] tracking-[0.2em] uppercase">Explore the world</span>
              </div>
            </Link>
            
            <p className="text-blue-100/60 leading-relaxed max-w-sm text-base ">
              We craft journeys that stay in your heart forever. Discover hidden gems and luxury destinations with our expert-led travel planning.
            </p>

            <div className="flex gap-4">
              {[FaFacebookF, FaInstagram, FaTwitter, FaYoutube].map((Icon, idx) => (
                <Link key={idx} href="#" className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:bg-[#ff5722] hover:border-[#ff5722] transition-all duration-300 group">
                  <Icon size={16} className="group-hover:scale-110" />
                </Link>
              ))}
            </div>
          </div>

          {/* --- 2. QUICK LINKS --- */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-black uppercase tracking-widest mb-8 text-white flex items-center gap-2">
              Explore <span className="w-8 h-[2px] bg-[#ff5722]"></span>
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-blue-100/60 hover:text-[#ff5722] flex items-center gap-2 transition-all group text-sm">
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* --- 3. CONTACT INFO --- */}
          <div className="lg:col-span-3">
            <h3 className="text-lg font-black uppercase tracking-widest mb-8 text-white flex items-center gap-2">
              Contact Us <span className="w-8 h-[2px] bg-[#ff5722]"></span>
            </h3>
            <div className="space-y-6">
              <div className="flex gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#ff5722]/20 transition-colors">
                  <MapPin className="text-[#ff5722]" size={20} />
                </div>
                <div>
                  <p className="text-xs font-black text-white/40 uppercase tracking-tighter mb-1">Our Location</p>
                  <p className="text-sm text-blue-100/70 ">123 Travel Tower, Sector 44,<br />New Delhi, India 110001</p>
                </div>
              </div>
              
              <div className="flex gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#ff5722]/20 transition-colors">
                  <PhoneCall className="text-[#ff5722]" size={20} />
                </div>
                <div>
                  <p className="text-xs font-black text-white/40 uppercase tracking-tighter mb-1">24/7 Helpline</p>
                  <Link href="tel:+919876543210" className="text-sm text-blue-100/70 hover:text-white  tracking-wide">+91 98765 43210</Link>
                </div>
              </div>
            </div>
          </div>

          {/* --- 4. DESTINATION GALLERY --- */}
          <div className="lg:col-span-3">
            <h3 className="text-lg font-black uppercase tracking-widest mb-8 text-white flex items-center gap-2">
              Moments <span className="w-8 h-[2px] bg-[#ff5722]"></span>
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {destinationGallery.map((src, index) => (
                <div key={index} className="relative aspect-square rounded-xl overflow-hidden group border border-white/5 shadow-2xl">
                  <img 
                    src={src} 
                    alt="Destination" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-125 group-hover:rotate-3"
                  />
                  <div className="absolute inset-0 bg-[#ff5722]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <ArrowUpRight size={16} className="text-white" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- BOTTOM SECTION: COPYRIGHT & TRUST --- */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-10">
            <p className="text-xs font-bold text-white/30 uppercase tracking-[0.2em]">
              © 2025 <span className="text-white">The Travllor</span>
            </p>
            <div className="hidden sm:flex items-center gap-2 text-white/30 text-[10px] font-black uppercase tracking-widest">
              <ShieldCheck size={14} className="text-[#ff5722]" /> Secure Booking Guaranteed
            </div>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-6">
            {['Privacy', 'Terms', 'Refunds', 'Support'].map((item) => (
              <Link key={item} href="#" className="text-[10px] font-black text-white/30 hover:text-[#ff5722] transition-colors uppercase tracking-[0.2em]">
                {item}
              </Link>
            ))}
          </div>
          
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
            <Globe2 size={14} className="text-[#ff5722]" />
            <span className="text-[10px] font-bold text-white/60">EN / INR</span>
          </div>
        </div>
      </div>
    </footer>
  );
}