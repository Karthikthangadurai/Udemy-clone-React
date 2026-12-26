import React from "react";
import { Link } from "react-router-dom";
import { FaGoogle, FaFacebook, FaApple } from "react-icons/fa";
import Loginimg from "../assets/loginimg.png";
import Loginimgsm from "../assets/loginimgsm.png";

const Signup = () => {
  return (
    <section className="bg-white p-4 md:p-8 md:w-[55%] md:mx-auto lg:w-full lg:flex justify-evenly items-center gap-20 xl:gap-0">
      <div>
        <img src={Loginimg} alt="Loginimage" width={640} className="hidden lg:block"/>
        <img src={Loginimgsm} alt="LoginImagesm" width={620} className="lg:hidden"/>
      </div>
      <div className="basis-lg xl:basis-md">
        <h1 className="mt-4 mb-4 md:text-xl lg:text-3xl font-semibold text-center">
          Sign up with email
        </h1>
        <input
          className="my-5 p-5 text-sm border border-gray-300 rounded w-full placeholder-black hover:border-amber-400 hover:bg-gray-50 focus:outline-purple-500"
          type="text"
          placeholder="Full name"
        />
        <br />
        <input
          className="mb-5 p-5 text-sm border border-gray-300 rounded w-full placeholder-black hover:border-amber-400 hover:bg-gray-50 focus:outline-purple-500"
          type="email"
          placeholder="Email"
        />
        <br />
        <label for="checkbox" className="cursor-pointer text-sm">
          <input
            type="checkbox"
            id="checkbox"
            className="w-4 h-4 cursor-pointer accent-purple-500"
          />{" "}
          Send me special offers, personalized recommendations, and learning
          tips.
        </label>
        <button className="mt-5 bg-violet-700 text-white w-full px-4 py-3 font-semibold rounded-lg hover:bg-purple-600 transition cursor-pointer">
          Continue
        </button>
        <p className="md:hidden my-6 text-center text-sm text-gray-400">
          ---------------- Other log in options ----------------
        </p>
        <p className="hidden md:block xl:hidden my-8 text-center text-sm text-gray-400">
          ----------------------- Other log in options -----------------------
        </p>
        <p className="hidden xl:block my-8 text-center text-sm text-gray-400">
          -------------------------------- Other log in options
          --------------------------------
        </p>
        <ul className="flex justify-center items-center gap-7">
          <li className="p-3 border border-purple-600 rounded-lg text-lime-500 hover:bg-gray-100 transition cursor-pointer">
            <FaGoogle size={24} />
          </li>
          <li className="p-3 border border-purple-600 rounded-lg text-blue-500 hover:bg-gray-100 transition cursor-pointer">
            <FaFacebook size={24} />
          </li>
          <li className="p-3 border border-purple-600 rounded-lg hover:bg-gray-100 transition cursor-pointer">
            <FaApple size={24} />
          </li>
        </ul>
        <p className="my-8 text-xs text-center">
          By signing up, you agree to our{" "}
          <a href="#" className="text-violet-800 underline underline-offset-3">
            Terms of Use
          </a>{" "}
          and{" "}
          <a href="#" className="text-violet-800 underline underline-offset-4">
            Privacy Policy
          </a>
          .
        </p>
        <p className="text-center p-4 bg-gray-100">
          Already have an account?{" "}
          <Link
            to={"/login"}
            className="underline underline-offset-4 font-semibold text-violet-700"
          >
            Log in
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Signup;
