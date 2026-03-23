"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

// 1. Move data to a separate config or fetch it from an API
const testimonials = [
  {
    id: 1,
    name: "Mike taylor",
    location: "Lahore, Pakistan",
    text: "“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”",
    avatar: "/mike.png",
  },
  {
    id: 2,
    name: "Chris Thomas",
    location: "CEO of Red Button",
    text: "“The service was incredible. From booking to the actual trip, everything was handled with extreme professionalism and care.”",
    avatar: "/chris.png",
  },
  {
    id: 3,
    name: "Kelly Johnson",
    location: "Travel Blogger",
    text: "“An unforgettable experience! The attention to detail and the hidden gems they showed us made this the best trip of my life.”",
    avatar: "/kelly.png",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const nextStep = () => setActive((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  const prevStep = () => setActive((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));

  // Logic to get the "Background" card index
  const nextIndex = (active + 1) % testimonials.length;

  return (
    <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      
      {/* LEFT CONTENT */}
      <div>
        <p className="text-[#5E6282] font-semibold uppercase tracking-widest text-sm mb-2">
          Testimonials
        </p>
        <h2 className="text-5xl font-bold text-[#181E4B] leading-tight mb-10 font-serif">
          What People Say <br /> About Us.
        </h2>
        
        {/* DYNAMIC DOTS */}
        <div className="flex gap-4">
          {testimonials.map((_, i) => (
            <button 
              key={i}
              onClick={() => setActive(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === active ? "bg-[#39425D] scale-125" : "bg-[#E5E5E5]"
              }`}
            />
          ))}
        </div>
      </div>

      {/* RIGHT CONTENT */}
      <div className="relative flex items-center h-[450px]">
        
        {/* BACK CARD (Static or subtle fade) */}
        <div className="absolute top-12 left-12 w-full max-w-[540px] border border-[#F7F7F7] rounded-xl p-8 bg-white -z-10 opacity-30 shadow-sm translate-y-10">
          <p className="text-[#5E6282] leading-relaxed mb-6 line-clamp-3">
            {testimonials[nextIndex].text}
          </p>
          <h4 className="font-bold text-[#5E6282] text-lg">{testimonials[nextIndex].name}</h4>
          <p className="text-[#5E6282] text-sm mt-1">{testimonials[nextIndex].location}</p>
        </div>

        {/* FRONT CARD (Animated) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="relative w-full max-w-[540px] bg-white rounded-xl p-10 shadow-[0_100px_80px_rgba(0,0,0,0.02),0_41.7776px_33.4221px_rgba(0,0,0,0.01)]"
          >
            {/* AVATAR */}
            <div className="absolute -left-8 -top-8 w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-lg">
              <Image
                src={testimonials[active].avatar}
                alt={testimonials[active].name}
                width={64}
                height={64}
                className="object-cover h-full w-full"
              />
            </div>
            
            <p className="text-[#5E6282] leading-relaxed mb-8 text-lg font-medium">
              {testimonials[active].text}
            </p>
            <h4 className="font-bold text-[#5E6282] text-lg">{testimonials[active].name}</h4>
            <p className="text-[#5E6282] text-sm mt-1">{testimonials[active].location}</p>
          </motion.div>
        </AnimatePresence>

        {/* CONTROLS */}
        <div className="ml-10 flex flex-col gap-10">
          <button onClick={prevStep} className="text-[#BCB7C2] hover:text-black transition-all hover:scale-110">
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none" className="rotate-180">
              <path d="M1 1L8 8L15 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
          <button onClick={nextStep} className="text-[#3E2E4D] hover:text-black transition-all hover:scale-110">
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
              <path d="M1 1L8 8L15 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}