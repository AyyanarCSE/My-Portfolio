import React, { useEffect, useState } from "react";
import img from "./images/bg1.jfif";

const Home = () => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const texts = [
    "Frontend Developer",
    "React JS | Tailwind CSS | Javascript ",
  ];

  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (charIndex < texts[textIndex].length) {
        setCharIndex(charIndex + 1);
      } else {
        // wait before switching to next text
        setTimeout(() => {
          setCharIndex(0);
          setTextIndex((prev) => (prev + 1) % texts.length);
        }, 1500);
      }
    }, 80); // typing speed

    return () => clearTimeout(timeout);
  }, [charIndex, textIndex, texts]);

  return (
    <div className="relative w-full h-screen">
      {/* Background Image */}
      <img
        src={img}
        alt="Background"
        className="w-full h-full object-cover"
      />

      {/* Overlay text */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white bg-black/40">
        <h1
          className="font-bold lg:text-7xl md:text-6xl text-3xl mb-4"
          style={{ fontFamily: "Tahoma" }}
        >
          Hi, I'm <span className="text-cyan-400">Ayyanar</span>
        </h1>
        

        {/* Simple letter-by-letter text */}
        <p
  className="lg:text-xl md:text-xl text-sm font-medium min-h-10 "
  style={{ fontFamily: "Tahoma" }}
>
  {texts[textIndex].slice(0, charIndex)}
</p>

      </div>
    </div>
  );
};

export default Home;
