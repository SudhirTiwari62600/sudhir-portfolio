import React from "react";
import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import Skills from "../components/Skills.jsx";
import ProjectsSection from "../components/ProjectsSection.jsx";
import ExperiencePreview from "../components/ExperiencePreview.jsx";
import ContactCTA from "../components/ContactCTA.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <ProjectsSection />
      <ExperiencePreview />
      <ContactCTA />
    </>
  );
}
