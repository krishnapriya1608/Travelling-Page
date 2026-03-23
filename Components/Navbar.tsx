import { Poppins } from "next/font/google";
import { Karla } from "next/font/google";


const poppins = Poppins({
    subsets: ["latin"],
    weight: ["400", "600", "700"],
});
const karla = Karla({
    subsets: ["latin"],
    weight: ["400", "500", "600"],
});

export default function Navbar() {

    return (
        <nav className="flex items-center justify-between px-10 py-6">

            <div className="flex items-center">
                <span className="text-4xl font-bold text-[#181E4B] tracking-tight flex items-center">
                    Jad
                    <span className="relative flex">
                        {/* The background circles behind the 'oo' */}
                        <div className="absolute me-1 inset-0 flex items-center -z-9 translate-y-1">
                            <div className="w-5 h-5 bg-[#F1A501] rounded-full"></div>
                            <div className="w-5 h-5 bg-[#F1A501] rounded-full -ml-1"></div>
                        </div>
                        oo.
                    </span>
                </span>
            </div>

            {/* MENU */}
            <ul className={`${karla.className} hidden md:flex ms-50 gap-8 text-gray-700 font-medium`}>
                <li className="cursor-pointer hover:text-black">Destinations</li>
                <li className="cursor-pointer hover:text-black">Hotels</li>
                <li className="cursor-pointer hover:text-black">Flights</li>
                <li className="cursor-pointer hover:text-black">Bookings</li>
            </ul>

            {/* RIGHT */}
            <div className={`flex ${karla.className}  items-center gap-6`}>
                <button className="text-black">Login</button>

                <button className="border px-4 py-2  belanosima-regular  text-black rounded-lg hover:bg-gray-100">
                    Sign up
                </button>

                <select className={`bg-transparent ${karla.className}   belanosima-regular  text-black outline-none`}>
                    <option>EN</option>
                    <option>FR</option>
                </select>
            </div>
        </nav>
    );
}