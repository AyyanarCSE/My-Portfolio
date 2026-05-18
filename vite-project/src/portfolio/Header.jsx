import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import logo from "./images/logo1.jpg";
// import { NavLink } from "react-router-dom";
const Header = () => {
  const [open, setOpen] = useState(true);

  function menu() {
    setOpen(!open);
  }




  return (
    <>
      {/* Header */}
      <div
        className="flex fixed z-100 top-0 left-0 right-0 justify-around items-center 
                     bg-gradient-to-r from-emerald-900/50 via-teal-800/50 to-cyan-700/50 
                     py-3 shadow-lg transition-all duration-500"
      >
        {/* Logo / Name */}
        <div className="flex space-x-3 items-center">
          <img src={logo} alt="" className="rounded-full size-7" />
          <h1 className="font-bold font-[arial,times-new-roman,Helvetica] md:text-2xl lg:text-2xl text-sm text-gray-100 tracking-wide">
            AYYANAR | DEVELOPER
          </h1>
        </div>

        {/* Desktop Menu */}
        <ul className="space-x-6 font-[arial,times-new-roman,Helvetica] hidden lg:flex text-gray-200 font-semibold">
          
          <li><a href="#about"   className="hover:text-cyan-400 transition ">
            About
          </a></li>
          <li><a href="#projects"  className="hover:text-cyan-400 transition">
            Projects
          </a></li>
          <li><a href="#intern"  className="hover:text-cyan-400 transition">
            Internship 
          </a></li>
          <li><a href="#education" className="hover:text-cyan-400 transition">
            Education
          </a></li>
          <li><a href="#certification"  className="hover:text-cyan-400 transition">
            Certifications
          </a></li>
          <li><a href="#contact"  className="hover:text-cyan-400 transition">
            Contact
          </a></li>
        </ul>

        {/* Mobile Dropdown Menu */}
        <div 
          className="fixed font-[arial,times-new-roman,Helvetica] z-50 top-14 rounded-b-2xl d  bg-gradient-to-r from-emerald-900/50 via-teal-800/50 to-cyan-700/50 
                     py-5 w-screen text-center shadow-md ease-in-out duration-200 transition-all transition-discrete  peer-has-checked:block... "
          style={{ display: open ? "none" : "block"  }}
        >
          <ul onClick={menu} className="space-y-4  flex-col flex lg:hidden text-gray-200 font-semibold">
            <li><a href="#about" className="hover:text-cyan-400 transition md:text-xl">
              About
            </a></li>
            <li><a href="#projects" className="hover:text-cyan-400 md:text-xl transition">
              Projects
            </a></li>
            <li><a href="#intern" className="hover:text-cyan-400 md:text-xl transition">
              Internship
            </a></li>
            <li><a href="#education" className="hover:text-cyan-400 md:text-xl transition">
              Education
            </a></li>
            <li><a href="#certification" className="hover:text-cyan-400 md:text-xl transition">
              Certifications
            </a></li>
            <li><a href="#contact" className="hover:text-cyan-400 md:text-xl transition">
              Contact
            </a></li>
          </ul>
        </div>

        {/* Menu Button */}
        <div>
          <button className="lg:hidden scroll-smooth text-gray-100 md:text-3xl text-2xl" onClick={menu}>
            {open ? (
              <FontAwesomeIcon icon={faBars} />
            ) : (
              <FontAwesomeIcon icon={faXmark} />
            )}
          </button>
        </div>
      </div>
    </>
  );
};

export default Header;

