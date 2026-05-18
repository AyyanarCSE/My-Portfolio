import React from "react";
import icon1 from "./images/meta.png";
import icon2 from "./images/linkedin.png";
import icon3 from "./images/pdf.jfif";
import icon4 from "./images/ibm.jpg";
import certificate1 from "./images/IBM.pdf";
import certificate2 from "./images/react-couresra.pdf";
import certificate3 from "./images/javascript.pdf";
import certificate4 from "./images/CertificateOfCompletion_HTML CSS and JavaScript Building the Web.pdf";
import certificate5 from "./images/CertificateOfCompletion_Introduction to Web Design and Development.pdf";
import certificate6 from "./images/Call Letter.pdf";


const Certification = () => {
  const all__details = [
    {
      name: "Web development Fundamentals",
      platform: "IBM",
      img: icon4,
      certificate: certificate1
    },
    {
      name: "React Basics",
      platform: "Meta",
      img: icon1,
      certificate: certificate2

    },
    {
      name: "Javascript Essential Training",
      platform: "Linkedin",
      img: icon2,
      certificate: certificate3
    },
    {
      name: "HTML, CSS & Javascript Build with Web",
      platform: "Linkedin",
      img: icon2,
      certificate: certificate4
    },
    {
      name: "Introduction to Web Design & Development",
      platform: "Linkedin",
      img: icon2,
      certificate: certificate5
    },
    {
      name: "Front-end Development Internship",
      platform: "Kevell Corp",
      img: icon3,
      certificate: certificate6
    },
  ];

  return (
    <section id="certification" className=" bg-gradient-to-r lg:py-15 md:py-15 pt-15 pb-0.5 from-emerald-900 flex flex-col items-center justify-center via-teal-800 to-cyan-700  font-sans text-white">
      <h1 className="lg:text-xl font-[arial,times-new-roman,Helvetica] md:text-xl text-sm text-center lg:mb-2 md:mb-2 mb-1">Self Learn I Have Done</h1>
      <p className="text-center font-[arial,times-new-roman,Helvetica] lg:mb-8 md:mb-7 mb-5 lg:text-6xl md:text-5xl pb-0 text-2xl font-bold">Certifications</p>

      {/* Scrollable container */}
      <div className="lg:max-h-78 md:max-h-75 max-h-55 md:w-150 w-70 lg:w-200 overflow-y-scroll md:space-y-4 space-y-2.5 lg:space-y-5 lg:p-4 md:p-3 p-2.5 rounded-xl bg-black/30 backdrop-blur-md shadow-lg">
        {all__details.map((item, index) => (
          <div
            className="bg-white/60 flex justify-between text-gray-900 rounded-xl lg:p-3 md:p-3 p-1.5 shadow-md transform transition w-full lg:hover:scale-102 md:hover:scale-102 hover:scale-90 lg:hover:shadow-xl md:hover:shadow-xl hover:shadow-lg"
            key={index}
          >
            <div className="">
              <h1 className="lg:text-lg font-[arial,times-new-roman,Helvetica] md:text-lg text-sm font-semibold">{item.name}</h1>
            <p className="flex items-center font-[arial,times-new-roman,Helvetica] lg:gap-2 md:gap-2 gap-1 lg:text-sm md:text-sm text-xs text-gray-700 mt-1">
              {item.platform}
              <img
                src={item.img}
                alt={item.platform}
                className="w-6 h-6 rounded-full"
              />
            </p>
            </div>
            <div className="flex justify-center items-center hover:underline hover:text-cyan-600 font-semibold">
              <a className=" text-sm hidden font-[arial,times-new-roman,Helvetica] md:block lg:block lg:text-lg md:text-lg" href={item.certificate} target="_blank" rel="noopener noreferrer">View Certificate</a>
              <a className=" text-sm lg:hidden font-[arial,times-new-roman,Helvetica] md:hidden l" href={item.certificate} target="_blank" rel="noopener noreferrer">Certificate</a>


            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certification;
