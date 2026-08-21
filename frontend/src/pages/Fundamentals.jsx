import React from "react";
import PageHeader from "../components/PageHeader.jsx";
import { FUNDAMENTALS } from "../data/seed";

export default function Fundamentals() {
  return (
    <>
      <PageHeader
        eyebrow="Core Knowledge"
        title="CS Fundamentals"
        description="Core computer science topics I've studied and applied."
      />
      <section className="section">
        <div className="container-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FUNDAMENTALS.map((group) => (
            <div key={group.category} className="card p-6 fade-section">
              <h2 className="text-sm font-bold uppercase tracking-wide text-accent-blueLight mb-4">
                {group.category}
              </h2>
              <ul className="space-y-2.5">
                {group.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2 text-sm text-text-secondary">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent-purpleLight shrink-0" />
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
