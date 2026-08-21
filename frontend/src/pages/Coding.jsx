import React from "react";
import PageHeader from "../components/PageHeader.jsx";
import { PROFILE, PROJECTS } from "../data/seed";

function ProfileLink({ label, url, description }) {
  return (
    <div className="card p-6 flex items-center justify-between gap-4 fade-section">
      <div>
        <h3 className="font-bold text-text-primary">{label}</h3>
        <p className="text-sm text-text-secondary">{description}</p>
      </div>
      {url ? (
        <a href={url} target="_blank" rel="noreferrer" className="btn-outline !py-2 !px-4 text-sm shrink-0">
          Visit
        </a>
      ) : (
        <span className="badge shrink-0">URL not added yet</span>
      )}
    </div>
  );
}

export default function Coding() {
  return (
    <>
      <PageHeader
        eyebrow="Practice"
        title="Coding Profiles"
        description="Where I practice data structures, algorithms, and problem solving."
      />
      <section className="section">
        <div className="container-xl max-w-2xl space-y-5">
          <ProfileLink label="GitHub" url={PROFILE.github} description="Profile and project repositories." />
          <ProfileLink label="LeetCode" url={PROFILE.leetcode} description="Problem-solving practice profile." />
          <ProfileLink
            label="GeeksforGeeks"
            url={PROFILE.gfg}
            description="Problem-solving practice profile."
          />

          <div className="card p-6 fade-section">
            <h3 className="font-bold text-text-primary mb-4">Project Repositories</h3>
            <ul className="space-y-3">
              {PROJECTS.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-4">
                  <span className="text-sm text-text-secondary">{p.name}</span>
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-accent-blueLight hover:text-accent-purpleLight"
                  >
                    View →
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
