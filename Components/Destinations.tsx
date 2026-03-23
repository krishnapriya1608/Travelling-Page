// components/Destinations.jsx
import Image from "next/image";

const destinations = [
  {
    image: "/Rome.png", 
    title: "Rome, Italy",
    price: "$5,42k",
    duration: "10 Days Trip",
  },
  {
    image: "/London.png",
    title: "London, UK",
    price: "$4.2k",
    duration: "12 Days Trip",
  },
  {
    image: "/fulleurope.png",
    title: "Full Europe",
    price: "$15k",
    duration: "28 Days Trip",
  },
];

export default function Destinations() {
  return (
    <section className="py-20 px-10 relative">
      <div className="text-center mb-16">
        <p className="text-[#5E6282] font-semibold uppercase text-sm tracking-widest">Top Selling</p>
        <h2 className="text-5xl font-bold text-[#181E4B] mt-2 font-serif">Top Destinations</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto relative">
        {/* DECORATIVE SWIRL SVG (Behind the last card) */}
        <div className="absolute right-[-40px] bottom-10 -z-10 hidden lg:block">
          <svg width="96" height="252" viewBox="0 0 96 252" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1C1 1 101.5 45.5 45 126C-11.5 206.5 95 251 95 251" stroke="#D5D5D5" strokeWidth="2" />
            <path d="M10 20C10 20 90 60 50 120C10 180 90 230 90 230" stroke="#D5D5D5" strokeOpacity="0.5" />
          </svg>
        </div>

        {destinations.map((item, i) => (
          <div 
            key={i} 
            className="bg-white rounded-[24px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group cursor-pointer"
          >
            {/* IMAGE CONTAINER */}
            <div className="h-[320px] overflow-hidden">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* TEXT CONTENT */}
            <div className="p-6 text-[#5E6282] font-medium">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg text-[#181E4B] font-bold">{item.title}</span>
                <span className="text-lg font-bold">{item.price}</span>
              </div>
              
              <div className="flex items-center gap-3">
                {/* Navigation Icon */}
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.66663 9.16667L18.3333 1.66667L10.8333 18.3333L9.16663 10.8333L1.66663 9.16667Z" fill="black" />
                </svg>
                <span className="text-sm">{item.duration}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}