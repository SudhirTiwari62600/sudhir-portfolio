import React from "react";
import { Link } from "react-router-dom";
import { EXPERIENCE, FREELANCE } from "../data/seed";

function formatDate(d) {
  if (!d) return "Present";
  const date = new Date(d);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export default function ExperiencePreview() {
  const items = [...EXPERIENCE, ...FREELANCE];

  return (
    <section id="experience" className="section bg-bg-surface/40">
      <div className="container-xl">
        <div className="text-center max-w-2xl mx-auto mb-14 fade-section">
          <p className="section-eyebrow">Experience</p>
          <h2 className="section-title">Where I&apos;ve worked</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((exp) => (
            <div key={`${exp.type}-${exp.id}`} className="card p-5 fade-section">
              <span className="badge mb-3">
                {exp.type === "FREELANCE" ? "Freelance" : "Internship"}
              </span>
              <h3 className="font-bold text-text-primary">{exp.role}</h3>
              <p className="text-sm text-accent-purpleLight mb-2">{exp.company}</p>
              <p className="text-xs text-text-muted mb-3">
                {formatDate(exp.startDate)} — {exp.isCurrent ? "Present" : formatDate(exp.endDate)}
              </p>
              <p className="text-sm text-text-secondary leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10 fade-section">
          <Link to="/experience" className="btn-outline">
            View Full Experience
          </Link>
        </div>
      </div>
    </section>
  );
}
