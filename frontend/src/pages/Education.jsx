import React from "react";
import PageHeader from "../components/PageHeader.jsx";
import { EDUCATION } from "../data/seed";

export default function Education() {
  return (
    <>
      <PageHeader eyebrow="Academics" title="Education" />
      <section className="section">
        <div className="container-xl max-w-2xl">
          {EDUCATION.map((ed) => (
            <div key={ed.id} className="card p-8 sm:p-10 fade-section">
              <h2 className="text-xl sm:text-2xl font-bold text-text-primary mb-2">{ed.degree}</h2>
              <p className="text-accent-purpleLight font-medium mb-1">{ed.institution}</p>
              <p className="text-text-secondary mb-4">{ed.university}</p>
              <div className="flex flex-wrap gap-3">
                <span className="badge">Aug 2022 – Jun 2026</span>
                <span className="badge">CGPA: {ed.cgpa}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
