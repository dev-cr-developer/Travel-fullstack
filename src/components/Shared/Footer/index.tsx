"use client";

import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { Phone, Mail, MapPin, ChevronRight, Activity, ArrowUpRight } from "lucide-react"; 
import Link from "next/link";
import Image from "next/image";

export default function DemoHealthcareFooter() {
  const medicalGallery = [
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=200",
    "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=200",
    "https://images.unsplash.com/photo-1581578731522-540428bc3c1c?w=200",
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=200",
    "https://images.unsplash.com/photo-1504813184591-01592fd03cf7?w=200",
    "https://images.unsplash.com/photo-1551076805-e1869033e561?w=200",
  ];

  return (
    <footer className="bg-[#1e3a5f] text-white pt-24 pb-12 relative overflow-hidden">
      {/* Decorative Blur Effect */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00c6ab] rounded-full blur-[150px] opacity-10 -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8">
          
          {/* 1. Brand & Description (4 Cols) */}
          <div className="lg:col-span-4 space-y-8">
            <div className="flex items-center gap-3">
              <div className="bg-[#00c6ab] p-2.5 rounded-xl shadow-lg shadow-[#00c6ab]/20">
                <Activity size={24} className="text-white" />
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase italic">MedCare</span>
            </div>
            
            <p className="text-blue-100/60 leading-relaxed text-base max-w-sm">
              Revolutionizing healthcare with a patient-first approach. We combine expert medical wisdom with cutting-edge digital solutions.
            </p>

            <div className="flex gap-4">
              {[FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter].map((Icon, idx) => (
                <Link key={idx} href="#" className="w-11 h-11 flex items-center justify-center rounded-xl bg-white/5 hover:bg-[#00c6ab] hover:text-white transition-all duration-300 border border-white/10 group">
                  <Icon size={18} className="group-hover:rotate-6" />
                </Link>
              ))}
            </div>
          </div>

          {/* 2. Quick Links (2 Cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-bold mb-8 relative inline-block">
              Services
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-[#00c6ab] rounded-full"></span>
            </h3>
            <ul className="space-y-4">
              {['Cardiology', 'Neurology', 'Pediatrics', 'Orthopedic', 'Dental Care'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-blue-100/60 hover:text-[#00c6ab] flex items-center gap-2 transition-all group text-sm font-medium">
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Contact Details (3 Cols) */}
          <div className="lg:col-span-3">
            <h3 className="text-lg font-bold mb-8 relative inline-block">
              Get In Touch
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-[#00c6ab] rounded-full"></span>
            </h3>
            <div className="space-y-6">
              <div className="flex gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#00c6ab]/20 transition-colors">
                  <MapPin className="text-[#00c6ab]" size={20} />
                </div>
                <p className="text-sm text-blue-100/60 leading-snug">Suite 404, MedCare Tower,<br />New York, NY 10001</p>
              </div>
              
              <div className="flex gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#00c6ab]/20 transition-colors">
                  <Phone className="text-[#00c6ab]" size={20} />
                </div>
                <div className="flex flex-col">
                  <Link href="tel:+1000000000" className="text-sm text-blue-100/60 hover:text-white">+1 (800) MED-CARE</Link>
                  <span className="text-[10px] text-[#00c6ab] font-bold uppercase tracking-widest mt-1">24/7 Support</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Facility Gallery (3 Cols) */}
          <div className="lg:col-span-3">
            <h3 className="text-lg font-bold mb-8 relative inline-block">
              Our Facility
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-[#00c6ab] rounded-full"></span>
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {medicalGallery.map((src, index) => (
                <div key={index} className="relative aspect-square rounded-xl overflow-hidden group border border-white/10 shadow-lg">
                  <img 
                    src={src} 
                    alt="Clinic" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
                  />
                  <div className="absolute inset-0 bg-[#00c6ab]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <ArrowUpRight size={16} className="text-white" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-20 pt-10 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-blue-100/40 text-center md:text-left">
              © 2025 <span className="text-white font-bold tracking-tight">MEDCARE</span>.Dev-Sharma
            </p>
            
            <div className="flex items-center gap-8">
              {['Privacy Policy', 'Terms of Service', 'Cookie Settings'].map((link) => (
                <Link key={link} href="#" className="text-xs font-bold text-blue-100/40 hover:text-[#00c6ab] transition-colors uppercase tracking-widest">
                  {link}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}