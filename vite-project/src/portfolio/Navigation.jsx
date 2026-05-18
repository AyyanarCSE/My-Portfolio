import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./About";
import Projects from "./Projects";
import Intern from "./Intern";
import Certification from "./Certification";
import Contact from "./contact";

const Navigation = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/Projects" element={<Projects />} />
        <Route path="/Intern" element={<Intern />} />
        <Route path="/Certification" element={<Certification />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Navigation;
