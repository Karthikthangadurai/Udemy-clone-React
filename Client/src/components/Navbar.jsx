import {React, useState} from "react";
import {Link} from "react-router-dom"
import { MdOutlineShoppingCart, MdLanguage, MdMenu } from "react-icons/md";
import { IoIosSearch } from "react-icons/io";
import { HiOutlineXMark } from "react-icons/hi2";
import logo from "../assets/udemy-logo.png";

const Navbar = () => {

  const [isVisible, setIsVisible] = useState(true);

  return (
    
    <header className="sticky top-0 z-10">
      {isVisible && (
      <div className="remove px-3 py-1 bg-[#C2E9EB] flex justify-between items-center">
        <div></div>
        <div className="flex items-center gap-5 font-semibold">
          <p>Save 40% off on Team Plan through Dec. 21. Terms apply</p>
          <button className="px-2 py-1.5 rounded-md text-sm cursor-pointer bg-violet-600 hover:bg-purple-700 text-white transition">Buy Now</button>
        </div>
        <p onClick={() => setIsVisible(false)} className="p-3 hover:bg-gray-50/30 hover:text-purple-600 rounded-lg cursor-pointer transition"><HiOutlineXMark size={18}/></p>
      </div>
      )}
      <nav className="p-2 md:p-3 bg-white shadow-lg text-black/70 flex justify-between md:justify-evenly items-center gap-1">
        {/* Mobile view */}
        <div className="md:hidden p-2 rounded-lg text-black/75 cursor-pointer hover:bg-gray-100">
          <a href="#">
            <MdMenu size={20} />
          </a>
        </div>

        <div className="text-black text-linear-to-l from-purple-400 to-violet-600 cursor-pointer">
          <Link to={"/"}>
            <img src={logo} alt="Udemy" className="w-20 lg:w-24" />
          </Link>
        </div>

        <div className="flex justify-between items-center md:hidden">
          <a
            href="#"
            className="p-2 rounded-lg text-black/75 cursor-pointer hover:bg-gray-100"
          >
            <IoIosSearch size={20} />
          </a>
          <a
            href="#"
            className="p-2 rounded-lg text-black/75 cursor-pointer hover:bg-gray-100"
          >
            <MdOutlineShoppingCart size={20} />
          </a>
        </div>

        {/* Laptop,Desktop view */}
        <div className="hidden md:inline-block text-sm cursor-pointer p-3 rounded-lg hover:bg-gray-100 hover:text-violet-700">
          <a href="#">Explore</a>
        </div>
        <div className="hidden lg:inline-block text-sm cursor-pointer p-3 rounded-lg hover:bg-gray-100 hover:text-violet-700">
          <a href="#">Subscribe</a>
        </div>
        <div className="hidden px-2 py-3 md:flex items-center md:gap-2 lg:gap-3 border border-gray-300 rounded-full md:w-[25%] lg:w-[35%] xl:w-[38%] 2xl:w-[45%] hover:bg-gray-100 focus-within:border-purple-700">
          <span className="">
            <IoIosSearch size={20} />
          </span>
          <input
            type="text"
            placeholder="Search for anything..."
            className="outline-none w-[92%]"
          />
        </div>
        <div className=" hidden md:inline-block text-sm cursor-pointer p-3 rounded-lg hover:bg-gray-100 hover:text-violet-700">
          <a href="#">Udemy Business</a>
        </div>
        <div className="hidden xl:inline-block text-sm cursor-pointer p-3 rounded-lg hover:bg-gray-100 hover:text-violet-700">
          <a href="#">Teach on Udemy</a>
        </div>
        <div className="hidden shoppingcart md:inline-block relative ">
          <div className="p-3 rounded-lg text-black/75 cursor-pointer hover:bg-gray-100 hover:text-violet-600">
            <a href="#">
              <MdOutlineShoppingCart size={20} />
            </a>
          </div>
          <div className="shoppingcartdetails hidden absolute top-10 right-0 rounded-lg border border-gray-300 shadow w-72 h-24 text-center bg-white">
            <p className="my-3 text-gray-400">Your cart is empty.</p>
            <a href="#" className="font-semibold text-violet-600">
              Keep shopping
            </a>
          </div>
        </div>
        <div className="hidden md:inline-block text-sm">
          <Link to={"/login"} className="px-3 lg:px-4 py-2.5 font-bold text-violet-600 border border-violet-700 rounded-lg cursor-pointer hover:bg-gray-100 ">
            Log in
          </Link>
        </div>
        <div className="hidden md:inline-block text-sm">
          <Link to={"/signup"} className="px-3 py-2.5 bg-violet-700 text-white font-bold rounded-lg cursor-pointer hover:bg-purple-700">
            Sign up
          </Link>
        </div>
        <div className="hidden md:inline-block text-black/80 p-2 border border-purple-700 rounded-md hover:bg-gray-100 ">
          <a href="#">
            <MdLanguage size={20} />
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
