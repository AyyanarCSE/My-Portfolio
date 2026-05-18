import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import {faWhatsapp,
  
  faGithub,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, phone, message } = formData;

    const whatsappNumber = "917871176093"; 
    const text = `Hello Ayyanar,
Name: ${name},
Email: ${email},
Phone: ${phone},
Message: ${message}`;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${text}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <section id="contact">
      <div  className="lg:py-15 md:py-15 py-15 px-5 lg:px-0 md:px-0 flex items-center justify-center bg-gradient-to-r from-emerald-900 via-teal-800 to-cyan-700 font-sans">
        <div className="bg-black/30 backdrop-blur-md lg:p-10 md:p-10 p-6 rounded-2xl shadow-xl w-150">
          <p className="text-gray-300 font-[arial,times-new-roman,Helvetica] font-medium text-center md:text-md text-sm lg:text-lg">
            GET IN TOUCH
          </p>
          <h1 className="lg:text-4xl font-[arial,times-new-roman,Helvetica] md:text-3xl text-2xl font-bold text-center text-white mb-6">
            Contact Me
          </h1>

          {/* FORM */}
          <form className="flex flex-col font-[arial,times-new-roman,Helvetica] md:space-y-4  space-y-3 lg:space-y-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="lg:p-3 md:p-3 p-2 lg:rounded-lg md:rounded-lg rounded-md placeholder:text-sm lg:placeholder:text-lg md:placeholder:text-lg placeholder-gray-300 focus:outline-none  bg-white/20 text-white"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="lg:p-3 md:p-3 p-2 lg:rounded-lg md:rounded-lg rounded-md placeholder:text-sm lg:placeholder:text-lg md:placeholder:text-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none"
            />

            <input
              type="number"
              name="phone"
              placeholder="Your Phone"
              value={formData.phone}
              onChange={handleChange}
              className="lg:p-3 md:p-3 p-2 lg:rounded-lg md:rounded-lg rounded-md placeholder:text-sm lg:placeholder:text-lg md:placeholder:text-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none"
            />

            <textarea
              name="message"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              required
              className="g:p-3 md:p-3 p-2 lg:rounded-lg md:rounded-lg rounded-md placeholder:text-sm lg:placeholder:text-lg md:placeholder:text-lg lg:h-30 md:h-30 h-20 bg-white/20 text-white placeholder-gray-300 focus:outline-none"
            />

            <button
              type="submit"
              className="bg-cyan-500 font-[arial,times-new-roman,Helvetica] hover:cursor-pointer text-white font-semibold text-sm lg;text-lg md:text-lg py-2 lg:py-3 md:py-3 lg:rounded-xl md;rounded-xl rounded-lg lg:hover:shadow-lg md:hover:shadow-lg hover:shadow-md lg:hover:scale-105 md:hover:scale-105 hover:scale-90 transition"
            >
              Send Message
            </button>
          </form>

          <br />
          <hr className="border-gray-400 lg:mb-6 md:mb-6 mb-3" />

          {/* SOCIAL ICONS */}
          <div className="flex justify-center gap-2 sm:gap-2 md:gap-4 lg:gap-6 text-white text-2xl">
            <a href="https://wa.me/917871176093" target="_blank" rel="noreferrer">
              <FontAwesomeIcon icon={faWhatsapp} className="hover:text-green-400 transtition" />
            </a>
            <a href="mailto:ayyanarlmc@gmail.com">
              <FontAwesomeIcon icon={faEnvelope} className="hover:text-red-400 transtition"/>
            </a>
            <a href="mailto:ayyanarlmc@gmail.com">
              <FontAwesomeIcon icon={faLinkedin} className="hover:text-blue-400 transtition" />
            </a>
            <a href="mailto:ayyanarlmc@gmail.com">
              <FontAwesomeIcon icon={faGithub} className="hover:text-gray-400 transtition" />
            </a>
            <a href="tel:+917871176093">
              <FontAwesomeIcon icon={faPhone} className="hover:text-violet-400 transtition"/>
            </a>
          </div>
        </div>
      </div>

      <div className="bg-black text-center py-2">
        <p className="text-white font-[arial,times-new-roman,Helvetica] text-xs md:text-sm lg:text-sm">
          Ayyanar © 2026 Webpage. All rights reserved.
        </p>
      </div>
    </section>
  );
};

export default Contact;
