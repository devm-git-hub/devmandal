


import React from "react";
import AboutImg from "../assets/ab.png";
import { IoArrowForward } from "react-icons/io5";

const About = () => {
  return (
    <div
     id="About"
  className="text-white flex flex-col md:flex-row items-center justify-center 
  bg-white/5 backdrop-blur-lg border border-white/10 
  shadow-xl mx-4 md:mx-20 rounded-xl p-8 md:p-12 mt-10 gap-10">
      {/* Image */}
      <div className="flex justify-center md:w-1/2">
        <img
          src={AboutImg}
          alt="About img"
          className="w-48 sm:w-64 md:w-80 object-contain"
        />
      </div>

      {/* Content */}
      <div className="md:w-1/2">
        <h2 className="text-2xl md:text-4xl font-bold mb-6">About</h2>

        <ul className="space-y-6">
          <li className="flex gap-3">
            <IoArrowForward size={25} className="mt-1" />
            <div>
              <h1 className="text-xl md:text-2xl font-semibold">
                Frontend Developer
              </h1>
              <p className="text-sm md:text-base">
                I build modern, responsive and user-friendly web interfaces using React and modern tools.
              </p>
            </div>
          </li>

          <li className="flex gap-3">
            <IoArrowForward size={25} className="mt-1" />
            <div>
              <h1 className="text-xl md:text-2xl font-semibold">
                React Developer
              </h1>
              <p className="text-sm md:text-base">
             
I build modern, responsive, and dynamic user interfaces using React, focusing on performance and clean component-based architecture.
              </p>
            </div>
          </li>

          <li className="flex gap-3">
            <IoArrowForward size={25} className="mt-1" />
            <div>
              <h1 className="text-xl md:text-2xl font-semibold">
               API Integration
              </h1>
              <p className="text-sm md:text-base">
                I work with APIs to fetch and manage real-time data, creating seamless and interactive user experiences in web applications.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default About;
