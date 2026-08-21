import React, { useEffect, useState } from "react";
import { getSkills } from "../services/contentService";
import { SKILLS as SEED_SKILLS } from "../data/seed";

export default function Skills() {
  const [skills, setSkills] = useState(SEED_SKILLS);

  useEffect(() => {
    let mounted = true;
    getSkills().then((data) => {
      if (mounted) setSkills(data);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section id="skills" className="section bg-bg-surface/40">
      <div className="container-xl">
        <div className="text-center max-w-2xl mx-auto mb-14 fade-section">
          <p className="section-eyebrow">Skills</p>
          <h2 className="section-title">Technologies I work with</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group) => (
            <div key={group.category} className="card p-6 fade-section">
              <h3 className="text-sm font-bold uppercase tracking-wide text-accent-purpleLight mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="badge">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
