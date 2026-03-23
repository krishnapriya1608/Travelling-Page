// components/BookingSteps.jsx
import Image from "next/image";

const steps = [
  {
    title: "Choose Destination",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
    iconColor: "bg-[#F15A2B]", 
    icon: "📍", 
  },
  {
    title: "Make Payment",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
    iconColor: "bg-[#006380]",
    icon: "💳",
  },
  {
    title: "Reach Airport on Selected Date",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
    iconColor: "bg-[#F0BB1F]", 
    icon: "✈️",
  },
];

export default function BookingSteps() {
  return (
    <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      
      {/* LEFT CONTENT: TEXT STEPS */}
      <div>
        <p className="text-[#5E6282] font-semibold text-lg mb-2">Easy and Fast</p>
        <h2 className="text-5xl font-bold text-[#181E4B] leading-tight mb-10 font-serif">
          Book Your Next Trip <br /> In 3 Easy Steps
        </h2>

        <div className="space-y-8">
          {steps.map((step, i) => (
            <div key={i} className="flex gap-5">
              <div className={`${step.iconColor} w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0`}>
                {step.icon}
              </div>
              <div>
                <h3 className="font-bold text-[#5E6282] text-lg">{step.title}</h3>
                <p className="text-[#5E6282] max-w-sm mt-1">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative flex justify-center">
        <div className="absolute top-0 right-10 w-64 h-64 bg-[#59B1E6] opacity-20 blur-[100px] -z-10"></div>

        <div className="bg-white rounded-[26px] p-6 shadow-2xl max-w-[370px] relative z-10">
          <div className="rounded-[24px] overflow-hidden mb-6 h-[160px]">
            <img src="/steps.png" alt="Greece" className="w-full h-full object-cover" />
          </div>
          <h3 className="text-xl font-bold text-black mb-2">Trip To Greece</h3>
          <p className="text-[#84829A] font-medium mb-4">14-29 June | by Robbin joseph</p>
          
          <div className="flex gap-4 mb-6">
            {["🌿", "🗺️", "✈️"].map((icon, i) => (
              <div key={i} className="w-9 h-9 bg-[#F5F5F5] rounded-full flex items-center justify-center grayscale opacity-70">
                {icon}
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3 text-[#84829A]">
              <span>🏢</span>
              <span className="font-medium">24 people going</span>
            </div>
            <button className="text-[#4152CA] text-xl">❤️</button>
          </div>

          {/* FLOATING "ONGOING" CARD */}
          <div className="absolute -right-20 top-1/2 bg-white rounded-2xl p-5 shadow-2xl flex gap-4 w-[250px] animate-bounce-slow">
            <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
              <img src="/romethumb.png" alt="Rome" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <p className="text-[#84829A] text-xs font-medium">Ongoing</p>
              <h4 className="font-bold text-black text-sm mb-2">Trip to rome</h4>
              <p className="text-xs font-bold mb-1"><span className="text-[#8A79DF]">40%</span> completed</p>
              <div className="w-full h-1.5 bg-[#F5F5F5] rounded-full overflow-hidden">
                <div className="h-full bg-[#8A79DF] w-[40%] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}