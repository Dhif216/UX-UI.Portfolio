import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Interests from "./components/Interests";
import Projects from "./components/Projects"; // <- new
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Interests />
      <Projects /> {/* <- new */}
      <Contact />
      <Footer />
    </>
  );
};

export default App;
