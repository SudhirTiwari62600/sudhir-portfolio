import React from "react";

export default function PageHeader({ eyebrow, title, description }) {
  return (
    <div className="border-b border-bg-border bg-bg-surface/40">
      <div className="container-xl py-14 sm:py-16 text-center fade-section">
        {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
        <h1 className="section-title">{title}</h1>
        {description ? (
          <p className="mt-4 text-text-secondary max-w-2xl mx-auto">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
