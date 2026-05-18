import React from "react";
import magnolia from "./images/magnolia.webp";
import coursera from "./images/coursera.png";
import portfolio from "./images/portfolio.png";
import EMI from "./images/emi.jfif";
import todo from "./images/todo.png";

const Projects = () => {
  const all_details = [
    {
      img: magnolia,
      name: "Magnolia Bakery",
      content:
        "The Magnolia Bakery landing page is built with HTML, Tailwind CSS, and JS. It features a soft pastel design with elegant gradients.",
      link:"https://ayyanarcse.github.io/Magnolia_bakery/",
    },
    {
      img: coursera,
      name: "Coursera",
      content:
        "I created a Coursera landing page using HTML, Tailwind CSS, and JavaScript. The design is modern, clean, and fully responsive across all devices.",
      link: "https://ayyanarcse.github.io/Course-Clone/",
    },
    {
      img: portfolio,
      name: "React-Portfolio",
      content:
        "I built a personal portfolio website using React.js. It showcases my skills, projects, and resume with a modern UI.",
        link : "https://ajayz-portfolio.netlify.app/"
    },
  

  
    {
      img: EMI,
      name: "EMI-Calculator",
      content:
        "I developed an EMI Calculator using HTML, Tailwind CSS, and JavaScript. It takes loan amount, interest rate, and tenure as inputs.",
        link:"https://ayyanarcse.github.io/EMI-Calculator/"
    },
    {
      img: todo,
      name: "TODO-List",
      content:"I created a To-Do List application using HTML, Tailwind CSS, and JavaScript. Users can add, edit, and delete tasks with a simple interface.",
      link: "https://ayyanarcse.github.io/TO-DO-LIST/",
    },
  ];

  return (
    <section id="projects" className="bg-gradient-to-r lg:pt-15 md:pt-10 pt-15 pb-0.5 from-emerald-900 via-teal-800 to-cyan-700 animate-gradient-x text-white">
      {/* Section Title */}
      <div className="text-center lg:space-y-7 md:space-y-5 space-y-3">
        <h1 className="lg:text-6xl font-[arial,times-new-roman,Helvetica]  md:text-5xl text-3xl font-bold tracking-wide">Projects</h1>
        <p className="text-gray-300 lg:max-w-3xl font-light lg:mx-auto lg:text-lg md:text-lg px-5 text-sm font-[arial,times-new-roman,Helvetica]">
          The projects I mention here showcase my skills and experience through
          my internships. Each project is briefly explained with links to code
          repositories and live demos. It reflects my ability to solve complex
          problems, work with different technologies, and manage projects
          effectively.
        </p>
      </div>
{/* First Row Projects */}
<div className="">
  <div className="flex scrollbar-none  overflow-x-scroll scroll-smooth  gap-6 py-5 px-10 lg:py-10 snap-x snap-mandatory">
    {all_details.map((item, index) => (
      <div
        key={index}
        className="min-w-[250px] md:min-w-[320px] sm:min-w-[300px] lg:min-w-[350px] snap-center scroll-smooth p-[3px] rounded-xl bg-gradient-to-r from-indigo-800 via-cyan-600 to-teal-500 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
      >
        <div className="flex flex-col scrollbar-none items-center p-3 lg:p-5 rounded-xl bg-white/50 text-black space-y-2 h-full">
          <img
            src={item.img}
            alt={item.name}
            className="w-full lg:h-50 md:h-50 h-40 object-cover rounded-xl"
          />
          <h1 className="text-lg md:text-xl font-[arial,times-new-roman,Helvetica] lg:text-xl font-semibold">{item.name}</h1>
          <p className="text-xs md:text-sm font-[arial,times-new-roman,Helvetica] lg:text-sm text-center text-gray-700">
            {item.content}
          </p>
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 font-[arial,times-new-roman,Helvetica] rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs md:text-sm lg:text-sm font-semibold shadow-md hover:shadow-xl hover:scale-110 transition-all duration-300"
          >
            View Project
          </a>
        </div>
      </div>
    ))}
  </div>
</div>
      {/* Second Row Projects
      <div className="lg:flex flex overflow-x-scroll lg:overflow-hidden min-w-[500px] items-center snap-x snap-mandatory gap-8 justify-center">
        {add_details.map((item, index) => (
          <div
            key={index}
            className="p-[3px] rounded-xl snap-start bg-gradient-to-r from-indigo-800 via-cyan-600 to-teal-500 transition-all duration-500 ease-in-out hover:scale-105 hover:shadow-2xl"
          >
            <div className="flex flex-col justify-center items-center p-4 rounded-xl hover:cursor-grab bg-white/50 text-black space-y-3 h-full">
              <img
                src={item.img}
                alt={item.name}
                className="w-80 h-50 object-cover rounded-xl"
              />
              <h1 className="text-xl font-semibold">{item.name}</h1>
              <p className="text-sm text-gray-700 w-80">{item.content}</p>
              <a href={item.link} target="_blank"
                rel="noopener noreferrer" className=" animation-pulse lg:px-5 md:px-6 md:py-2 px-4 py-2 lg:py-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm  font-semibold shadow-md hover:shadow-xl hover:scale-110 transform transition-all duration-300">view project</a>
            </div>
          </div>
        ))}
      </div> */}

    </section>
  );
};

export default Projects;
