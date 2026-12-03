import React from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import image1 from "../assets/images/generative-ai.webp";
import image2 from "../assets/images/certifications.webp";
import image3 from "../assets/images/data-science.webp";

const Links = [
  {
    image: image1,
    buttonText: "Generative AI",
  },
  {
    image: image2,
    buttonText: "IT Certifications",
  },
  {
    image: image3,
    buttonText: "Data Science",
  },
];

const Slidebar = () => {
  return (
    <section className="w-[95%] xl:w-[85%] mx-auto my-10">
      <div className="flex flex-col md:flex-row gap-5 ">
        <div className="flex flex-col justify-center gap-1 md:w-[33%]">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold">
            Learn <em>essential</em> career and <b>life</b> skills
          </h2>
          <p className="text-black/85 font-light mt-2">
            Udemy helps you build in-demand skills fast and advance your career
            in a changing job market
          </p>
        </div>
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
            {Links.map((link, index) => (
              <div key={index} className="relative cursor-pointer">
                <img
                  src={link.image}
                  alt="image"
                  className=" rounded-lg h-60 md:h-96"
                />
                <div className="absolute bottom-2 left-2 w-[85%] p-3 sm:bottom-4 sm:left-5 flex items-center justify-evenly md:p-4 md:gap-5 cursor-pointer bg-white shadow rounded-2xl hover:shadow-xl">
                  <button className="bg-white text-sm md:text-lg">
                    {link.buttonText}
                  </button>
                  <button className="hidden md:inline-block bg-white font-light">
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:flex gap-7 justify-center items-center">
            <button className="p-2 rounded-full shadow-lg cursor-pointer border border-gray-100">
              <ChevronLeft size={20} />
            </button>
            <p className="p-2 bg-gray-300 rounded-2xl inline-block"></p>
            <p className="p-2 bg-gray-300 rounded-2xl inline-block"></p>
            <p className="p-2 bg-gray-300 rounded-2xl inline-block"></p>
            <p className="p-2 bg-gray-300 rounded-2xl inline-block"></p>
            <button className="p-2 rounded-full shadow-lg cursor-pointer border border-gray-100">
              <ChevronRight size={20} />
            </button>
          </div>
          <button className="text-violet-700 font-semibold bg-white rounded-lg shadow p-2 cursor-pointer hover:bg-violet-600 hover:text-white transition md:hidden">Show more</button>
        </div>
      </div>
    </section>
  );
};

export default Slidebar;
