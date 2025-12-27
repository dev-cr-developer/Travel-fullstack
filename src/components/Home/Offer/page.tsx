"use client";

import React from "react";
import Link from "next/link";
import { MapPin, ArrowRight, Sparkles, Navigation } from "lucide-react";

const packages = [
  {
    name: "Goa",
    img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800",
    packages: 15,
    price: "₹15,000",
    type: "Beach Holiday",
    cols: "lg:col-span-8", 
  },
  {
    name: "Rajasthan",
    img: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800",
    packages: 30,
    price: "₹14,999",
    type: "Heritage",
    cols: "lg:col-span-4",
  },
  {
    name: "Assam",
    img: "https://images.unsplash.com/photo-1578981320111-c7e9426cd6e8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YXNzYW18ZW58MHx8MHx8fDA%3D",
    packages: 18,
    price: "₹11,999",
    type: "Nature",
    cols: "lg:col-span-4",
  },
  {
    name: "Darjeeling",
    img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800",
    packages: 15,
    price: "₹15,000",
    type: "Mountains",
    cols: "lg:col-span-4",
  },
  {
    name: "Agra",
    img: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800",
    packages: 15,
    price: "₹6,999",
    type: "Culture",
    cols: "lg:col-span-4",
  },
];

const BestPackagesModern = () => {
  return (
    <section className="py-24 bg-[#fafbfc] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 mb-4">
              <Sparkles size={16} className="text-[#ff5722]" />
              <span className="text-[#ff5722] font-black text-xs tracking-[0.3em] uppercase">
                Curated Collections
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl  text-[#1a2b48] tracking-tight leading-none">
              The Best <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff5722] to-[#ff8a65]">
                Travel Packages
              </span>
            </h2>
          </div>
          <p className="text-black max-w-md text-right hidden lg:block">
            Take a well-deserved break with your loved ones. Our family packages
            are designed to offer comfort for the elders and endless fun for the
            kids.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {packages.map((pkg, idx) => (
            <Link
              key={idx}
              href={`/packages/domestic/${pkg.name.toLowerCase()}`}
              className={`${pkg.cols} group relative h-[500px] rounded-[3rem] overflow-hidden bg-white shadow-2xl shadow-slate-200 transition-all duration-700 hover:-translate-y-2`}
            >
              <img
                src={pkg.img}
                alt={pkg.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a2b48] via-[#1a2b48]/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Floating Labels */}
              <div className="absolute top-8 left-8 flex flex-col gap-2">
                <span className="w-fit bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full">
                  {pkg.type}
                </span>
              </div>
              <div className="absolute top-8 right-8 w-20 h-20 bg-white rounded-full flex flex-col items-center justify-center shadow-2xl scale-0 group-hover:scale-100 transition-transform duration-500">
                <p className="text-[8px] font-black text-[#ff5722] uppercase">
                  From
                </p>
                <p className="text-sm font-black text-[#1a2b48]">
                  {pkg.price.split("₹")[1]}
                </p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-10">
                <div className="flex items-center gap-2 text-[#ff5722] mb-3">
                  <Navigation
                    size={14}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">
                    {pkg.packages} Plans available
                  </span>
                </div>

                <h3 className="text-4xl font-black text-white mb-6 group-hover:tracking-wider transition-all duration-500">
                  {pkg.name}
                </h3>

                <div className="flex items-center gap-3">
                  <div className="h-[2px] w-12 bg-[#ff5722] group-hover:w-20 transition-all duration-500" />
                  <span className="text-white text-xs font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore Details
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-20 flex justify-center">
          <button className="group relative flex items-center gap-4 bg-[#1a2b48] text-white px-12 py-6 rounded-2xl cursor-pointer text-sm uppercase tracking-[0.2em] overflow-hidden transition-all hover:pr-16">
            <span className="relative z-10">View All Destinations</span>
            <ArrowRight
              className="absolute right-8 translate-x-10 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all"
              size={20}
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default BestPackagesModern;
