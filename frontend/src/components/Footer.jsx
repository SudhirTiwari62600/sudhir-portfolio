import React from "react";
import { Link } from "react-router-dom";
import { PROFILE } from "../data/seed";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-bg-border bg-bg-surface/60">
      <div className="container-xl py-12 grid grid-cols-1 sm:grid-cols-3 gap-10">
        <div>
          <p className="font-extrabold text-lg text-text-primary">{PROFILE.name}</p>
          <p className="text-sm text-accent-purpleLight mb-3">{PROFILE.title}</p>
          <p className="text-sm text-text-secondary leading-relaxed max-w-xs">
            Building full-stack applications with Java, Spring Boot, React, and MySQL.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-text-primary mb-4">Explore</p>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/experience" className="link-underline">Experience</Link></li>
            <li><Link to="/education" className="link-underline">Education</Link></li>
            <li><Link to="/fundamentals" className="link-underline">CS Fundamentals</Link></li>
            <li><Link to="/coding" className="link-underline">Coding</Link></li>
            <li><Link to="/contact" className="link-underline">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-text-primary mb-4">Connect</p>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="link-underline">
                GitHub
              </a>
            </li>
            {PROFILE.linkedin ? (
              <li>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="link-underline">
                  LinkedIn
                </a>
              </li>
            ) : null}
            <li>
              <a href={`mailto:${PROFILE.email}`} className="link-underline">
                {PROFILE.email}
              </a>
            </li>
            <li>
              <a href={PROFILE.resumeUrl} download className="link-underline">
                Download Resume
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-bg-border">
        <div className="container-xl py-5 text-center text-xs text-text-muted">
          © {year} Sudhir Tiwari. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
