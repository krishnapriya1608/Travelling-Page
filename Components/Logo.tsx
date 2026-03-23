"use client";

import { motion } from "framer-motion";

const partners = [
    { name: "Axon Airlines", logo: "/axon.png" },
    { name: "Jetstar", logo: "/jetstar.png" },
    { name: "Expedia", logo: "/expedia.png", hasShadow: true },
    { name: "Qantas", logo: "/qantas.png" },
    { name: "Alitalia", logo: "/alitalia.png" },
];

export default function Newsletter() {
    return (
        <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto overflow-visible">

            {/* PARTNERS LOGO CLOUD */}
            <div className="flex flex-wrap justify-between items-center gap-10 mb-32">
                {partners.map((brand, i) => (
                    <div
                        key={i}
                        className={`flex-1 min-w-[150px] flex justify-center items-center px-8 py-6 rounded-xl transition-all duration-300 grayscale hover:grayscale-0 cursor-pointer
              ${brand.hasShadow ? 'bg-white shadow-[0_20px_50px_rgba(0,0,0,0.06)] scale-110' : 'hover:bg-white hover:shadow-lg'}`}
                    >
                        <img src={brand.logo} alt={brand.name} className="max-h-12 w-auto object-contain" />
                    </div>
                ))}
            </div>

            <div className="relative">
                <div className="absolute -right-5 -top-5 w-20 h-20 bg-gradient-to-tr from-[#511695] to-[#5E73E1] rounded-full flex items-center justify-center z-20 shadow-lg">
                    <img src="/arrow.png" alt="send" className="w-8 h-8" />
                </div>

           
                <div className="relative z-10 bg-[#DFD7F9] bg-opacity-20 rounded-tl-[129px] rounded-[20px] p-12 md:p-20 text-center border border-white/30 backdrop-blur-sm overflow-hidden">

                    
                    <div className="absolute -top-24 -right-24 w-[300px] h-[300px] border border-[#8A79DF] opacity-20 rounded-full pointer-events-none"></div>
                    <div className="absolute -top-20  -right-16 w-[200px] h-[200px] border border-[#8A79DF] opacity-20 rounded-full pointer-events-none"></div>
                    <div className="absolute -top-12 -right-10 w-[200px] h-[200px] border border-[#8A79DF] opacity-20 rounded-full pointer-events-none"></div>
                    <div className="absolute -top-9 -right-8 w-[200px] h-[200px] border border-[#8A79DF] opacity-20 rounded-full pointer-events-none"></div>

                    
                    <div className="absolute -bottom-28 -left-28 w-[400px] h-[350px] border border-[#8A79DF] opacity-10 rounded-full pointer-events-none"></div>
                    <div className="absolute -bottom-28 -left-24 w-[200px] h-[200px] border border-[#8A79DF] opacity-10 rounded-full pointer-events-none"></div>
                    <div className="absolute -bottom-16 -left-14 w-[200px] h-[200px] border border-[#8A79DF] opacity-10 rounded-full pointer-events-none"></div>
                    <div className="absolute -bottom-10 -left-8 w-[200px] h-[200px] border border-[#8A79DF] opacity-10 rounded-full pointer-events-none"></div>

                    <div className="relative z-20">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#5E6282] max-w-3xl mx-auto leading-snug mb-12">
                            Subscribe to get information, latest news and other interesting offers about Jadoo
                        </h2>

                        <form className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
                            <div className="relative w-full md:flex-1">
                                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-[#39425D] opacity-50">
                                    <svg width="21" height="18" viewBox="0 0 21 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M4 1H17C18.6569 1 20 2.34315 20 4V14C20 15.6569 18.6569 17 17 17H4C2.34315 17 1 15.6569 1 14V4C1 2.34315 2.34315 1 4 1Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M1 4L10.5 10.5L20 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="w-full bg-white rounded-xl py-5 pl-16 pr-6 outline-none text-[#39425D] placeholder-[#39425D] placeholder-opacity-50 shadow-sm"
                                />
                            </div>

                            <button className="w-full md:w-auto bg-gradient-to-b from-[#FF946D] to-[#FF7D68] text-white px-12 py-5 rounded-xl font-semibold shadow-lg transition-transform active:scale-95 hover:brightness-110">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="absolute -bottom-16 -right-16 -z-10 opacity-30">
                    <div className="grid grid-cols-5 gap-4">
                        {[...Array(15)].map((_, i) => (
                            <div key={i} className={`text-2xl font-light ${i === 7 ? 'text-[#747DEF]' : 'text-[#E5E5E5]'}`}>
                                +
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}