import React from "react";
import PageHeader from "../components/PageHeader.jsx";
import { EXPERIENCE, FREELANCE } from "../data/seed";

function formatDate(d) {
  if (!d) return "Present";
  const date = new Date(d);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

function TimelineBlock({ items, title }) {
  return (
    <div className="mb-14 last:mb-0">
      <h2 className="text-xl font-bold mb-8">{title}</h2>
      <ol className="relative border-l border-bg-border pl-8 space-y-10">
        {items.map((exp) => (
          <li key={`${exp.type}-${exp.id}`} className="relative fade-section">
            <span className="absolute -left-[37px] top-1 h-4 w-4 rounded-full bg-brand-gradient ring-4 ring-bg" />
            <div className="card p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <h3 className="font-bold text-text-primary">{exp.role}</h3>
                {exp.isCurrent ? <span className="badge">Present</span> : null}
              </div>
              <p className="text-sm text-accent-purpleLight mb-1">{exp.company}</p>
              <p className="text-xs text-text-muted mb-3">
                {exp.startDate ? `${formatDate(exp.startDate)} — ${exp.isCurrent ? "Present" : formatDate(exp.endDate)}` : "Dates not specified"}
              </p>
              <p className="text-sm text-text-secondary leading-relaxed">{exp.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Experience() {
  return (
    <>
      <PageHeader
        eyebrow="Career"
        title="Experience"
        description="Internships and freelance work I've done so far."
      />
      <section className="section">
        <div className="container-xl max-w-3xl">
          <TimelineBlock items={EXPERIENCE} title="Internships" />
          <TimelineBlock items={FREELANCE} title="Freelancing" />
        </div>
      </section>
    </>
  );
}
