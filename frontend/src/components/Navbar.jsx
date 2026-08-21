import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { PROFILE } from "../data/seed";

const NAV_LINKS = [
  { label: "Home", hash: "home" },
  { label: "About", hash: "about" },
  { label: "Skills", hash: "skills" },
  { label: "Projects", hash: "projects" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  const goToSection = (hash) => {
    setOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    } else {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg-surface/90 backdrop-blur-md border-b border-bg-border shadow-lg shadow-black/20"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="container-xl flex h-16 sm:h-[72px] items-center justify-between" aria-label="Primary">
        <Link to="/" className="flex items-center gap-2 font-extrabold text-lg text-text-primary">
          <span className="h-8 w-8 rounded-lg bg-brand-gradient flex items-center justify-center text-sm">
            ST
          </span>
          <span className="hidden sm:inline">Sudhir Tiwari</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <button
              key={link.hash}
              onClick={() => goToSection(link.hash)}
              className="link-underline text-sm font-medium"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={PROFILE.resumeUrl}
            download
            className="btn-outline !px-4 !py-2 text-sm"
          >
            Download Resume
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="link-underline text-sm font-medium"
          >
            GitHub
          </a>
          {PROFILE.linkedin ? (
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="link-underline text-sm font-medium"
            >
              LinkedIn
            </a>
          ) : null}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-bg-border text-text-primary"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition-transform duration-300 ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-0.5 w-5 bg-current transition-opacity duration-300 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 top-[14px] h-0.5 w-5 bg-current transition-transform duration-300 ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out bg-bg-surface border-b border-bg-border ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="container-xl py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.hash}
              onClick={() => goToSection(link.hash)}
              className="text-left py-2.5 px-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-card text-sm font-medium"
            >
              {link.label}
            </button>
          ))}
          <div className="h-px bg-bg-border my-2" />
          <a href={PROFILE.resumeUrl} download className="py-2.5 px-2 text-sm font-medium text-accent-blueLight">
            Download Resume
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="py-2.5 px-2 text-sm font-medium text-text-secondary"
          >
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
}
