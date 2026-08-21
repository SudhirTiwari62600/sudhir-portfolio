import React from "react";
import { PROFILE, QUICK_FACTS, KEY_STRENGTHS, EDUCATION, EXPERIENCE } from "../data/seed";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-xl">
        <div className="text-center max-w-2xl mx-auto mb-14 fade-section">
          <p className="section-eyebrow">About Me</p>
          <h2 className="section-title">A bit about my background</h2>
          <p className="mt-4 text-text-secondary leading-relaxed">{PROFILE.intro}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Timeline */}
          <div className="lg:col-span-2 space-y-8">
            <div className="card p-6 sm:p-8 fade-section">
              <h3 className="text-lg font-bold mb-5">Education</h3>
              <ol className="relative border-l border-bg-border pl-6 space-y-6">
                {EDUCATION.map((ed) => (
                  <li key={ed.id} className="relative">
                    <span className="absolute -left-[29px] top-1 h-3 w-3 rounded-full bg-brand-gradient" />
                    <p className="font-semibold text-text-primary">{ed.degree}</p>
                    <p className="text-sm text-text-secondary">{ed.institution}</p>
                    <p className="text-sm text-text-muted">{ed.university}</p>
                    <p className="text-xs text-text-muted mt-1">
                      Aug 2022 – Jun 2026 &middot; CGPA: {ed.cgpa}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="card p-6 sm:p-8 fade-section">
              <h3 className="text-lg font-bold mb-5">Experience</h3>
              <ol className="relative border-l border-bg-border pl-6 space-y-6">
                {EXPERIENCE.map((exp) => (
                  <li key={exp.id} className="relative">
                    <span className="absolute -left-[29px] top-1 h-3 w-3 rounded-full bg-brand-gradient" />
                    <p className="font-semibold text-text-primary">
                      {exp.role} &middot; {exp.company}
                    </p>
                    <p className="text-sm text-text-secondary">{exp.description}</p>
                    {exp.isCurrent ? (
                      <span className="badge mt-2">Present</span>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Sidebar: quick facts + strengths */}
          <div className="space-y-8">
            <div className="card p-6 sm:p-8 fade-section">
              <h3 className="text-lg font-bold mb-4">Quick Facts</h3>
              <ul className="space-y-3">
                {QUICK_FACTS.map((fact) => (
                  <li key={fact} className="flex items-start gap-2 text-sm text-text-secondary">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent-purpleLight shrink-0" />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6 sm:p-8 fade-section">
              <h3 className="text-lg font-bold mb-4">Key Strengths</h3>
              <ul className="space-y-3">
                {KEY_STRENGTHS.map((s) => (
                  <li key={s} className="flex items-start gap-2 text-sm text-text-secondary">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent-blueLight shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
