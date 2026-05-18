import React from "react";
import callletter from "./images/Call Letter.pdf"

const Intern = () => {
  return (
    <section id="intern" className=" flex flex-col  items-center  justify-center  lg:py-15 md:py-15 pt-15 pb-0.5  bg-gradient-to-r from-emerald-900 via-teal-800 to-cyan-700 ">
      <h1 className="lg:text-6xl md:text-5xl text-3xl font-[arial,times-new-roman,Helvetica] text-white font-bold lg:mb-10 md:mb-8 mb-5 ">
        Internship
      </h1>
      <div className="lg:max-w-3xl  md:mx-10 mx-3 space-y-2.5 bg-black/30 backdrop-blur-lg rounded-2xl shadow-xl lg:px-5 md:px-5 md:py-10 px-5 py-5 lg:py-10 text-center text-white transform transition duration-500 hover:scale-105 hover:shadow-2xl">
        {/* Title */}

        {/* Subtitle */}
        <p className="lg:text-2xl font-[arial,times-new-roman,Helvetica] md:text-xl text-lg font-semibold text-cyan-300 lg:mb-4 md:mb-3  animate-fadeIn delay-200">
          Front-End Development 
        </p>

        {/* Description */}
        <p className=" lg:leading-relaxed font-[arial,times-new-roman,Helvetica] lg:text-lg md:text-lg text-sm text-gray-200 lg:mb-6 lg:animate-fadeIn lg:delay-400 ">
          I successfully completed a one-month Front-End Development internship
          at Kevell Corp from April 2025 May 2025 During this period, I worked
          on designing user-friendly interfaces, creating responsive web
          layouts, and enhancing overall user experience through innovative
          design solutions. The internship gave me hands-on industry experience
          and strengthened my skills in visual design, prototyping, and
          collaboration.
        </p>

        {/* Certificate Button */}
        <a
        href={callletter}
          target="_blank"
          rel="noopener noreferrer"
          className=" animation-pulse font-[arial,times-new-roman,Helvetica] lg:px-8 md:px-6 md:py-2 px-4 py-2 lg:py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white lg:text-lg md:text-sm text-sm font-semibold shadow-md hover:shadow-xl hover:scale-110 transform transition-all duration-300"
        >
          View Call Letter
        </a>
      </div>
    </section>
  );
};

export default Intern;
