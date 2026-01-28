import React from "react";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/layout/About";
import Projects from "./components/sections/Projects";
import Footer from "./components/sections/Footer";
import Contact from "./components/sections/Contact";

const App = () => {
  return <div className="min-h-screen bg-black text-white overflow-x-hidden">
     <Navbar />

      
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact/>
      </main>

    
      <Footer />
  </div>;
};

export default App;
