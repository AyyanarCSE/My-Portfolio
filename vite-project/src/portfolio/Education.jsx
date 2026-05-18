import React from "react";

const Education = () => {
  const all__details = [
    {
      name: "Bachelor of Engineering in Computer Science and Engineering.",
      college: "PSN College of Engineering & Technology, Tirunelveli",
      content:
        "Bachelor of Computer Science graduate with a CGPA of 8.2 (up to 8th semester). Completed some projects like commercial websites and a responsiveness.",
    }];
    const detail = [
    {
      name: "HSC",
      college: "Everest Mariappa Nadar Hr. Sec School, Kovilpatti",
      content: "I took Maths Computer Group and scored 67% in my HSC.",
    },
    {
      name: "SSC",
      college: "Everest Mariappa Nadar Hr. Sec School, Kovilpatti",
      content: "I secured 75% in my SSC.",
    },
  ];

  return (
    <section id="education" className=" lg:space-y-6 md:space-y-5 space-y-3  bg-gradient-to-r from-emerald-900 via-teal-800 to-cyan-700  lg:py-15 md:py-15 pt-15 pb-0.5 font-sans">
      <h1 className="lg:text-6xl font-[arial,times-new-roman,Helvetica] md:text-5xl text-3xl font-bold text-center lg:pb-5 md:pb-4 pb-3 text-white ">
        Education
      </h1>

      <div className="flex flex-col px-3 lg:px-0 md:px-10 items-center justify-center ">
        {all__details.map((item, index) => (
          <div
            key={index}
            className="bg-black/30 rounded-2xl shadow-lg lg:p-5 md:p-4 p-3  lg:space-y-2.5 md:space-y-2.5 space-y-2 transform transition duration-500 hover:scale-105 hover:shadow-2xl"
          >
            <h2 className="lg:text-2xl font-[arial,times-new-roman,Helvetica] md:text-2xl text-lg font-semibold text-cyan-500 ">
              {item.name}
            </h2>
            <p className="text-white font-[arial,times-new-roman,Helvetica] text-sm lg:text-lg md:text-lg">{item.college}</p>
            <p className="text-white font-[arial,times-new-roman,Helvetica] text-sm lg:text-lg md:text-lg lg:w-220">{item.content}</p>
          </div>
        ))}
      </div>

      <div className="lg:flex md:flex lg:px-0 md:px-10 px-3 block space-y-3 lg:space-y-0 md:space-y-0 items-center justify-center gap-5">
        {detail.map((item, index) => (
          <div
            key={index}
            className="bg-black/30 rounded-2xl lg:space-y-2.5 md:space-y-2.5 space-y-2 shadow-lg lg:p-5 md:p-4 p-3 transform transition duration-500 hover:scale-105 hover:shadow-2xl"
          >
            <h2 className="lg:text-2xl font-[arial,times-new-roman,Helvetica] md:text-2xl text-lg font-semibold text-cyan-500 ">
              {item.name}
            </h2>
            <p className="text-white font-[arial,times-new-roman,Helvetica] text-sm md:text-lg lg:text-lg">{item.college}</p>
            <p className="text-white font-[arial,times-new-roman,Helvetica] text-sm lg:text-lg md:text-lg ">{item.content}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
