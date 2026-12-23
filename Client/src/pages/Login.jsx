import React from "react";
import { Link } from "react-router-dom";
import { FaGoogle, FaFacebook, FaApple } from "react-icons/fa";
import Loginimg from "../assets/loginimg.png";

const Login = () => {
  return (
    <section className="bg-white flex justify-evenly items-center">
      <div>
        <img src={Loginimg} alt="LoginImage" width={650} />
      </div>
      <div className="basis-md">
        <h1 className="mb-4 text-3xl font-bold text-center">Log in to continue your learning journey</h1>
        <input className="my-5 p-5 text-sm border border-gray-400 rounded w-full placeholder-black hover:border-amber-400 focus:outline-purple-500" type="text" placeholder="Email or Phone Number" />
        <br />
        <button className="bg-violet-700 text-white w-full px-4 py-3 font-semibold rounded-lg hover:bg-purple-600 transition cursor-pointer">Continue</button>
        <p className="my-8 text-center text-sm text-gray-400">-------------------------------- Other log in options --------------------------------</p>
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
        <p className="text-center mt-14 p-4 bg-gray-100 border-b border-b-gray-300">
          Don't have an account? <Link to={"/signup"} className="underline underline-offset-4 font-semibold text-violet-700">Sign Up</Link>
        </p>
        <p className="text-center p-4 bg-gray-100 underline underline-offset-4 font-semibold text-violet-700"><Link>Log in with your organization</Link></p>
      </div>
    </section>
  );
};

export default Login;
