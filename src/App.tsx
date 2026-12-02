import { useState, useEffect } from "react";
import Navbar from "./components/layout/Navbar";
import { navLinks } from "./data/navigation";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Experience from "./components/sections/experiences/Experience";
import Projects from "./components/sections/projects/Projects";
import Skills from "./components/sections/Skills";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";
import Education from "./components/sections/Education";

function App() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    // IntersectionObserver watches all sections and tells us
    // which one is currently most visible in the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0,
      },
    );

    // Observe every section that has an id matching a nav link
    navLinks.forEach((link) => {
      const el = document.getElementById(link.href.replace("#", ""));
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar activeSection={activeSection} />
      <main className="flex flex-col xl:px-50 lg:px-20 md:px-2 items-stretch">
        {/* Sections go here — each needs an id matching its nav link */}
        <section id="hero">
          <Hero />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="experience">
          <Experience />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="education">
          <Education />
        </section>
        <section id="skills">
          <Skills />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;
