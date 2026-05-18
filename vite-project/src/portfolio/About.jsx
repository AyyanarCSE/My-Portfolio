import React from "react";
import icon1 from "./images/html-icon-sm.png";
import icon2 from "./images/css.png";
import icon3 from "./images/tailwind.webp";
import icon4 from "./images/java-script.png"
import icon5 from "./images/atom.png"
import { useEffect, useState } from "react";
import resume from "./images/Ayyanar-resume (3).pdf"


const About = () => {
  const aboutItems = [
    { img: icon1, name: "HTML5",level:95 },
    { img: icon2, name: "CSS3",level:80},
    { img: icon3, name: "Tailwind",level:85},
    { img: icon4, name: "JavaScript",level:70 },
    { img: icon5, name: "React JS", level:55},

  ];

  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setAnimate(true);
    }, 500); // ⏱ delay before animation starts
  }, []);

  return (
    <section id="about" className="bg-gradient-to-r  from-emerald-900 via-teal-800 to-cyan-700 text-white lg:py-15 md:py-15 md:px-8 pt-15 pb-0.5 px-5 lg:px-10 lg:space-y-10 md:space-y-8 space-y-5  shadow-lg">
      <div className="lg:space-y-5 md:space-y-3 space-y-2">
        <p className="lg:text-xl font-semibold font-[arial,times-new-roman,Helvetica] md:text-lg tracking-wide text-gray-200 uppercase">
          Introduction
        </p>

        <h1 className="lg:text-4xl font-[arial,times-new-roman,Helvetica]   text-xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">
          A Bit About Me
        </h1>

        <p className="text-gray-200 subpixel-antialiased tracking-wide font-[arial,times-new-roman,Helvetica] lg:max-w-270 md:text-lg text-sm lg:text-lg mb-3 lg:mb-5 md:mb-5 leading-relaxed">
          I am Ayyanar, a recently graduated Computer Science professional specializing in Frontend Development. I build responsive and high-performance web applications using HTML, CSS, Tailwind CSS, JavaScript, and React.I am a self-motivated learner who continuously strives to improve practical knowledge and stay updated with emerging technologies, and I am eager to contribute to real-world projects.
        </p>

        <a
          href={resume}
          target="_blank"
          rel="noopener noreferrer"
          className=" animate-pulse  font-[arial,times-new-roman,Helvetica] bg-gradient-to-r from-indigo-600 to-cyan-500 text-white rounded-full lg:text-lg  md:text-sm text-xs md:text-md font-semibold lg:px-8 lg:py-3 md:py-4 md:px-5 px-5 py-3 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
        >
          Download CV
        </a>
      </div>

      {/* Merged About_data items */}
      <div className="lg:flex justify-center md:grid md:grid-cols-3 md:justify-center md:items-center  pt-5 items-center space-y-2 lg:space-y-0 sm:flex  sm:gap-4 md:gap-4 lg:gap-5">
        {aboutItems.map((item, index) => (
          <div
            key={index}
            className="lg:p-[2.5px] md:p-[2.5px] p-[2px]   rounded-xl bg-gradient-to-r from-indigo-800 via-cyan-600 to-teal-500 transition-all duration-500 ease-in-out"
          >
            <div className=" lg:flex-col space-x-3 flex md:flex md:flex-col lg:flex justify-center items-center lg:p-10 md:p-6 p-3 rounded-xl bg-white/50 lg:space-y-3 space-y-2 transform transition-all duration-300 hover:-scale-x-105 hover:scale-y-105 hover:cursor-pointer">
              <img src={item.img} alt={item.name} className="lg:w-16 lg:h-16 md:w-15 md:h-15 w-13 h-13" />
              <h1 className="lg:text-lg font-[arial,times-new-roman,Helvetica] text-sm md:text-lg font-semibold text-center lg:w-30 w-28 text-black">
                {item.name}
              </h1>
              
                <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner overflow-hidden">

              <div
              className="h-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 shadow-md transition-all duration-1000 ease-out"
              style={{
                width: animate ? `${item.level}%` : "0%",
                transitionDelay: `${index * 200}ms`, // ⏳ stagger effect
              }}
            ></div>
            </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;



