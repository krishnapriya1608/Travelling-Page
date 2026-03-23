import { Cormorant } from "next/font/google";

const cormorant = Cormorant({
    subsets: ["latin"],
    weight: ["400", "600", "700"],
});
export default function Hero() {
    return (
        <section className="flex flex-col md:flex-row items-center justify-between px-10 py-16">

            {/* LEFT */}
            <div className="max-w-lg">
                <p className={`text-red-700 font-bold`}>
                    BEST DESTINATIONS AROUND THE WORLD
                </p>

                <h1 className={`${cormorant.className} text-5xl font-bold text-black leading-tight mt-4`}>
                    Travel,{" "}
                    <span className="relative inline-block px-1">
                        enjoy
                        <svg
                            viewBox="0 0 385 14"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="absolute -bottom-1 left-0 w-full h-[14px] -z-10"
                            preserveAspectRatio="none"
                        >
                            <path
                                d="M3 9.5C100.5 -1.5 294.5 -1.5 392 9.5"
                                stroke="#DF6951"
                                strokeWidth="6"
                                strokeLinecap="round"
                            />
                        </svg>
                    </span>{" "}
                    and live a new and full life
                </h1>

                <p className={`  text-black mt-4`}>
                    Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.        </p>

                <div className="flex items-center gap-6 mt-10">
                    {/* Left Button: Yellow with soft shadow */}
                    <button className="bg-[#F1A501] text-white px-7 py-4 rounded-xl font-medium shadow-[0_20px_35px_rgba(241,165,1,0.15)] hover:shadow-[0_20px_35px_rgba(241,165,1,0.3)] transition-all">
                        Find out more
                    </button>

                    <button className="flex items-center gap-4 group">
                        <div className="relative">
                            <div className="bg-[#DF6951] w-12 h-12 rounded-full flex items-center justify-center shadow-[0_15px_30px_rgba(223,105,81,0.3)] group-hover:scale-110 transition-transform">
                                <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1"></div>
                            </div>
                            <div className="absolute inset-0 bg-[#DF6951] rounded-full blur-xl opacity-20 -z-10"></div>
                        </div>
                        <span className="text-[#686D77] text-sm">Play Demo</span>
                    </button>
                </div>
            </div>

            <div className="relative mt-10 md:mt-0">
                <img
                    src="/hero-img.png"
                    alt="travel"
                    className="w-[380px] relative z-10"
                />
            </div>
        </section>
    );
}