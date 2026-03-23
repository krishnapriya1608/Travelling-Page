import Image from "next/image";
import Hero from "@/Components/Hero";
import Services from "@/Components/Services";
import Destinations from "@/Components/Destinations";
import Navbar from "@/Components/Navbar";
import Steps from "@/Components/Steps";
import Testimonials from "@/Components/Testimonials";
import Logo from "@/Components/Logo";
import Footer from "@/Components/Footer";


export default function Home() {
  return (
    <div>
      
      <div className="relative overflow-hidden">
        {/* THE CURVED BACKGROUND SHAPE */}
        <div
          className="absolute top-0 right-0 w-[50%] h-[800px] bg-[#FFF1DA] -z-10 pointer-events-none" style={{
            clipPath: "path('M 900 0 L 800 900 L 700 1000 C 650 230 100 400 20 0 Z')"
          }}
        ></div>

        {/* CONTENT */}
        <div className="relative z-10">
          <Navbar />
          <Hero />
        </div>
      </div>

      <Services />
      <Destinations />
      <Steps/>
      <Testimonials/>
      <Logo/>
      <Footer/>
    </div>
  );
}