import React from 'react';
import Image from 'next/image';
import { Globe, Smile, Backpack, Star, LucideIcon, Briefcase } from 'lucide-react';

interface StatItemProps {
  Icon: LucideIcon;
  count: string;
  label: string;
}

const StatItem = ({ Icon, count, label }: StatItemProps) => {
  return (
    <div className="flex items-center gap-4">
      <Icon className="text-amber-500 w-12 h-12" strokeWidth={1.5} />
      <div className="text-left">
        <span className="block text-5xl font-bold text-amber-500 tabular-nums">
          {count}
        </span>
        <span className="text-gray-600 font-medium text-lg tracking-tight">
          {label}
        </span>
      </div>
    </div>
  );
};

export default function TravllorLanding() {
  return (
    <main className="bg-white min-h-screen py-10 px-4 flex items-center justify-center font-sans">
      <div className="max-w-[1400px] w-full grid grid-cols-12 gap-4">
        
        {/* LEFT COLUMN: 2 Vertical Images */}
        <div className="col-span-2 flex flex-col gap-4">
          <div className="relative h-[450px] w-full">
            <Image src="https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aGltYWNoYWx8ZW58MHx8MHx8fDA%3D" alt="Camping" fill className="object-cover " />
          </div>
          <div className="relative h-[250px] w-full">
            <Image src="https://images.unsplash.com/photo-1503265192943-9d7eea6fc77a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aGltYWNoYWx8ZW58MHx8MHx8fDA%3D" alt="Group" fill className="object-cover " />
          </div>
        </div>
        <div className="col-span-8 flex flex-col justify-between">
          <div className="grid grid-cols-4 gap-4">
            <div className="relative h-32 w-full">
              <Image src="https://images.unsplash.com/photo-1608048329019-e71dccdeff3c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGhpbWFjaGFsfGVufDB8fDB8fHww" alt="Palace" fill className="object-cover  " />
            </div>
            <div className="relative h-32 w-full">
              <Image src="https://images.unsplash.com/photo-1597754865557-96ea6b53c9db?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGhpbWFjaGFsfGVufDB8fDB8fHww" alt="Friends" fill className="object-cover " />
            </div>
            <div className="relative h-32 w-full">
              <Image src="https://images.unsplash.com/photo-1652543393067-281cea9b8c02?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGhpbWFjaGFsfGVufDB8fDB8fHww" alt="Forest" fill className="object-cover  " />
            </div>
            <div className="relative h-32 w-full">
              <Image src="https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFsaXxlbnwwfHwwfHx8MA%3D%3D" alt="Camera" fill className="object-cover  " />
            </div>
          </div>
          <section className="text-center py-10">
            <p className="text-gray-500 font-medium text-sm mb-2 tracking-wide">Turning Trips Into Lifelong Memories</p>
            <h1 className="text-5xl font-bold text-[#1a1a1a] mb-12">
              Why Choose <span className="text-amber-500">Travllor?</span>
            </h1>
            
            <div className="flex justify-center items-center gap-12">
              <StatItem Icon={Briefcase} count="800+" label="Reviews" />
              <div className="h-16 w-[1px] bg-gray-300"></div>
              <StatItem Icon={Globe} count="50+" label="Destinations" />
              <div className="h-16 w-[1px] bg-gray-300"></div>
              <StatItem Icon={Smile} count="1000+" label="Happy Customers" />
            </div>
          </section>
          <div className="grid grid-cols-3 gap-4">
            <div className="relative h-32 w-full">
              <Image src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YmFsaXxlbnwwfHwwfHx8MA%3D%3D" alt="Party" fill className="object-cover " />
            </div>
            <div className="relative h-32 w-full">
              <Image src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205" alt="Sparklers" fill className="object-cover " />
            </div>
            <div className="relative h-32 w-full">
              <Image src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e" alt="Nature" fill className="object-cover " />
            </div>
          </div>
        </div>
        <div className="col-span-2 flex flex-col gap-4">
          <div className="relative h-[250px] w-full">
            <Image src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YmFsaXxlbnwwfHwwfHx8MA%3D%3D" alt="Fire" fill className="object-cover grayscale" />
          </div>
          <div className="relative h-[450px] w-full">
            <Image src="https://images.unsplash.com/photo-1501555088652-021faa106b9b" alt="Hiking" fill className="object-cover " />
          </div>
        </div>

      </div>
    </main>
  );
}