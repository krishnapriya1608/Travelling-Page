"use client";

import { useState } from "react";
import Image from "next/image";

const services = [
  { 
    title: "Calculated Weather", 
    desc: "Built Wicket longer admire do barton vanity itself do in it.", 
    icon: "📡", 
  },
  { 
    title: "Best Flights", 
    desc: "Engrossed listening. Park gate sell they west hard for the.", 
    icon: "✈️", 
  },
  { 
    title: "Local Events", 
    desc: "Barton vanity itself do in it. Preferd to men it engrossed listening.", 
    icon: "🎤", 
  },
  { 
    title: "Customization", 
    desc: "We deliver outsourced aviation services for military customers", 
    icon: "⚙️",
}
];

export default function Services() {
  // Track the hovered index. Default to 1 (Best Flights) as per the design
  const [hoveredIndex, setHoveredIndex] = useState(1);

  return (
    <section className="relative py-20 px-10 overflow-hidden">
      {/* DECORATIVE DOTS */}
      <div className="absolute top-10 right-10 opacity-40">
        <div className="grid grid-cols-4 gap-4">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-[#E5E5E5] rounded-full"></div>
          ))}
        </div>
      </div>

      <div className="text-center mb-16">
        <p className="text-[#5E6282] font-semibold uppercase tracking-widest text-sm">Category</p>
        <h2 className="text-5xl font-bold text-[#181E4B] mt-2 font-serif">We Offer Best Services</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto relative">
        {services.map((item, i) => (
          <div 
            key={i} 
            className="relative"
            onMouseEnter={() => setHoveredIndex(i)}
            // Optional: Uncomment the line below if you want the red card to disappear when not hovering anything
            // onMouseLeave={() => setHoveredIndex(null)} 
          >
            {/* DYNAMIC RED CARD BACKGROUND 
                - Shows if the current index 'i' matches 'hoveredIndex'
            */}
            {hoveredIndex === i && (
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-[#DF6951] rounded-tl-[30px] rounded-br-[10px] -z-10 animate-in fade-in zoom-in duration-300"></div>
            )}

            <div className={`h-full p-10 bg-white rounded-[36px] transition-all duration-300 flex flex-col items-center text-center cursor-pointer
              ${hoveredIndex === i ? 'shadow-2xl -translate-y-2' : 'hover:shadow-xl'}`}>
              
              <div className="relative mb-6 h-20 w-24 flex items-center justify-center">
                
                <div className="absolute top-0 right-0 w-12 h-12 bg-[#FFF1DA] rounded-tr-lg rounded-bl-3xl -z-0"></div>
            <p className="relative z-10 w-16 text-4xl h-16 object-contain">{item.icon}</p>
              </div>

              <h3 className="text-xl font-bold text-[#1E1D4C] mb-4">{item.title}</h3>
              <p className="text-[#5E6282] leading-relaxed text-sm">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}