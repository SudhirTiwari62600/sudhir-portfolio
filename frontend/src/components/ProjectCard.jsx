import React from "react";

export default function ProjectCard({ project }) {
  const techs = Array.isArray(project.technologies)
    ? project.technologies
    : typeof project.technologies === "string"
    ? project.technologies.split(",").map((t) => t.trim())
    : [];

  return (
    <div className="card p-6 sm:p-7 flex flex-col h-full transition-transform duration-300 hover:-translate-y-1 hover:shadow-glow fade-section">
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="text-lg font-bold text-text-primary">{project.name}</h3>
        {project.type ? <span className="badge shrink-0">{project.type}</span> : null}
      </div>

      <p className="text-sm text-text-secondary leading-relaxed mb-4">{project.description}</p>

      {project.problemSolved ? (
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent-blueLight mb-1">
            Problem Solved
          </p>
          <p className="text-sm text-text-secondary leading-relaxed">{project.problemSolved}</p>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2 mb-6 mt-auto pt-2">
        {techs.map((t) => (
          <span key={t} className="badge">
            {t}
          </span>
        ))}
      </div>

      <div className="flex gap-3">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-outline !py-2.5 !px-4 text-sm flex-1 text-center"
        >
          GitHub
        </a>
        {project.liveDemoUrl ? (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-primary !py-2.5 !px-4 text-sm flex-1 text-center"
          >
            Live Demo
          </a>
        ) : null}
      </div>
    </div>
  );
}
