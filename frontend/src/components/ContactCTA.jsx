import React from "react";
import { Link } from "react-router-dom";
import { PROFILE } from "../data/seed";

export default function ContactCTA() {
  return (
    <section className="section">
      <div className="container-xl">
        <div className="card relative overflow-hidden p-10 sm:p-14 text-center fade-section">
          <div className="absolute inset-0 bg-brand-gradient-soft" aria-hidden="true" />
          <div className="relative">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
              Let&apos;s build something together
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto mb-8">
              I&apos;m open to Software Developer roles and full-stack opportunities. Feel free to reach
              out — I usually respond within a day or two.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="btn-primary">
                Contact Me
              </Link>
              <a href={`mailto:${PROFILE.email}`} className="btn-outline">
                {PROFILE.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
