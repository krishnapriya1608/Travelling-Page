"use client";

import { useState } from "react";



export default function LandingPage() {
 

  return (
    <div className="bg-white overflow-x-hidden">
      


     

      {/* 3. FOOTER SECTION */}
      <footer className="pt-24 pb-12 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          <div className="lg:col-span-2">
            <h2 className="text-4xl font-bold text-[#181E4B] mb-6">Jadoo.</h2>
            <p className="text-[#5E6282] text-sm max-w-xs leading-loose">
              Book your trip in minute, get full Control for much longer.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-[#080809] text-xl mb-6">Company</h4>
            <ul className="space-y-4 text-[#5E6282] font-medium">
              <li><a href="#" className="hover:text-black">About</a></li>
              <li><a href="#" className="hover:text-black">Careers</a></li>
              <li><a href="#" className="hover:text-black">Mobile</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#080809] text-xl mb-6">Contact</h4>
            <ul className="space-y-4 text-[#5E6282] font-medium">
              <li><a href="#" className="hover:text-black">Help/FAQ</a></li>
              <li><a href="#" className="hover:text-black">Press</a></li>
              <li><a href="#" className="hover:text-black">Affiliates</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#080809] text-xl mb-6">More</h4>
            <ul className="space-y-4 text-[#5E6282] font-medium">
              <li><a href="#" className="hover:text-black">Airlinefees</a></li>
              <li><a href="#" className="hover:text-black">Airline</a></li>
              <li><a href="#" className="hover:text-black">Low fare tips</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex gap-6">
            <div className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center text-black cursor-pointer hover:scale-110 transition-all">f</div>
            <div className="w-10 h-10 bg-gradient-to-tr from-[#F85E08] to-[#B612E8] text-white shadow-md rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-all">IG</div>
            <div className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center text-black cursor-pointer hover:scale-110 transition-all">tw</div>
          </div>

          <div className="text-center">
            <p className="text-[#5E6282] font-medium mb-4">Discover our app</p>
            <div className="flex gap-4">
              <button className="bg-black text-white px-4 py-2 rounded-xl flex items-center gap-2 text-[10px] font-bold tracking-tighter">
                <span className="text-xl">▶</span> <div><p className="opacity-60 uppercase text-[8px]">Get it on</p> GOOGLE PLAY</div>
              </button>
              <button className="bg-black text-white px-4 py-2 rounded-xl flex items-center gap-2 text-[10px] font-bold tracking-tighter">
                <span className="text-xl"></span> <div><p className="opacity-60 text-[8px]">Available on the</p> Apple Store</div>
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mt-20 text-[#5E6282] font-medium text-sm">
          All rights reserved@jadoo.co
        </div>
      </footer>
    </div>
  );
}