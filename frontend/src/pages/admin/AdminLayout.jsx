import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

const LINKS = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/projects", label: "Projects" },
  { to: "/admin/experience", label: "Experience" },
  { to: "/admin/skills", label: "Skills" },
  { to: "/admin/education", label: "Education" },
  { to: "/admin/messages", label: "Messages" },
];

export default function AdminLayout({ children }) {
  const [open, setOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  const linkClass = ({ isActive }) =>
    `block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
      isActive ? "bg-brand-gradient text-white" : "text-text-secondary hover:bg-bg-card hover:text-text-primary"
    }`;

  return (
    <div className="min-h-[85vh] flex">
      {/* Mobile top bar */}
      <div className="md:hidden fixed top-16 left-0 right-0 z-40 bg-bg-surface border-b border-bg-border px-4 py-3 flex items-center justify-between">
        <span className="font-semibold text-sm">Admin CMS</span>
        <button
          onClick={() => setOpen((v) => !v)}
          className="btn-outline !py-1.5 !px-3 text-xs"
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`md:sticky md:top-[72px] md:h-[calc(100vh-72px)] md:w-64 shrink-0 bg-bg-surface border-r border-bg-border p-4 md:flex md:flex-col ${
          open ? "block fixed top-[112px] left-0 right-0 z-40" : "hidden md:flex"
        }`}
      >
        <nav className="flex-1 space-y-1">
          {LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={linkClass} onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <button onClick={handleLogout} className="btn-outline w-full mt-4 text-sm">
          Logout
        </button>
      </aside>

      {/* Content */}
      <main className="flex-1 p-5 sm:p-8 mt-14 md:mt-0">{children}</main>
    </div>
  );
}
