import React from "react";
import { useNavigate } from "react-router-dom";
import { PROFILE } from "../data/seed";

export default function Hero() {
  const navigate = useNavigate();

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToContact = () => {
    navigate("/contact");
  };

  return (
    <section id="home" className="section pt-14 sm:pt-20">
      <div className="container-xl grid grid-cols-1 md:grid-cols-[1.15fr,0.85fr] gap-12 md:gap-8 items-center">
        {/* Text content */}
        <div className="order-2 md:order-1 text-center md:text-left animate-fade-in-up">
          <p className="section-eyebrow">Full-Stack Developer</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
            {PROFILE.name}
          </h1>
          <p className="mt-3 text-xl sm:text-2xl font-semibold bg-clip-text text-transparent bg-brand-gradient">
            {PROFILE.title}
          </p>
          <p className="mt-5 text-base sm:text-lg text-text-secondary max-w-xl mx-auto md:mx-0 leading-relaxed">
            {PROFILE.intro}
          </p>

          <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-3">
            <button onClick={scrollToProjects} className="btn-primary">
              View My Work
            </button>
            <a href={PROFILE.resumeUrl} download className="btn-outline">
              Download Resume
            </a>
            <button onClick={scrollToContact} className="btn-ghost border border-bg-border rounded-xl">
              Contact Me
            </button>
          </div>

          <div className="mt-7 flex justify-center md:justify-start gap-5 text-text-secondary">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hover:text-accent-purpleLight transition-colors"
            >
              GitHub
            </a>
            {PROFILE.linkedin ? (
              <a
                href="https://www.linkedin.com/in/sudhir-tiwari-b377b9255"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hover:text-accent-purpleLight transition-colors"
              >
                LinkedIn
              </a>
            ) : null}
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="hover:text-accent-purpleLight transition-colors"
            >
              Email
            </a>
          </div>
        </div>

        {/* Photo */}
        <div className="order-1 md:order-2 flex justify-center animate-fade-in">
          <div className="relative">
            <div className="absolute -inset-2 rounded-full bg-brand-gradient opacity-60 blur-2xl" aria-hidden="true" />
            <div className="relative h-44 w-44 sm:h-56 sm:w-56 lg:h-64 lg:w-64 rounded-full p-[3px] bg-brand-gradient">
              <img
                src="/images/SudhirImage.png"
                alt={`${PROFILE.name} profile photo`}
                className="h-full w-full rounded-full object-cover border-4 border-bg"
                onError={(e) => {
                  e.currentTarget.src =
                    "data:image/svg+xml;utf8," +
                    encodeURIComponent(
                      `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><rect width='100%' height='100%' fill='#131a2e'/><text x='50%' y='50%' font-size='90' fill='#9b5cf6' text-anchor='middle' dominant-baseline='central' font-family='Inter, sans-serif'>ST</text></svg>`
                    );
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
