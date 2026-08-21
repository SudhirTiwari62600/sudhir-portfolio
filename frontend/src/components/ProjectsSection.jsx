import React, { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard.jsx";
import { getProjects } from "../services/contentService";
import { PROJECTS as SEED_PROJECTS } from "../data/seed";

export default function ProjectsSection() {
  const [projects, setProjects] = useState(SEED_PROJECTS);

  useEffect(() => {
    let mounted = true;
    getProjects().then((data) => {
      if (mounted) {
        const sorted = [...data].sort(
          (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
        );
        setProjects(sorted);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section id="projects" className="section">
      <div className="container-xl">
        <div className="text-center max-w-2xl mx-auto mb-14 fade-section">
          <p className="section-eyebrow">Projects</p>
          <h2 className="section-title">Selected work</h2>
          <p className="mt-4 text-text-secondary">
            A few full-stack and backend projects built with Java, Spring Boot, React, and MySQL.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
