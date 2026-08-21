import api from "./api";
import { PROJECTS, EXPERIENCE, FREELANCE, SKILLS, EDUCATION } from "../data/seed";

// Each function tries the live Spring Boot API first.
// If the backend is not running (e.g. static frontend-only preview),
// it falls back to the seed data so the site never breaks for a visitor.

export async function getProjects() {
  try {
    const { data } = await api.get("/projects");
    if (Array.isArray(data) && data.length) return data;
    return PROJECTS;
  } catch {
    return PROJECTS;
  }
}

export async function getExperience() {
  try {
    const { data } = await api.get("/experience");
    if (Array.isArray(data) && data.length) return data;
    return [...EXPERIENCE, ...FREELANCE];
  } catch {
    return [...EXPERIENCE, ...FREELANCE];
  }
}

export async function getSkills() {
  try {
    const { data } = await api.get("/skills");
    if (Array.isArray(data) && data.length) {
      // group flat skill list by category to match seed shape
      const grouped = {};
      data.forEach((s) => {
        grouped[s.category] = grouped[s.category] || [];
        grouped[s.category].push(s.name);
      });
      return Object.entries(grouped).map(([category, items]) => ({ category, items }));
    }
    return SKILLS;
  } catch {
    return SKILLS;
  }
}

export async function getEducation() {
  try {
    const { data } = await api.get("/education");
    if (Array.isArray(data) && data.length) return data;
    return EDUCATION;
  } catch {
    return EDUCATION;
  }
}

export async function submitContact(payload) {
  const { data } = await api.post("/contact", payload);
  return data;
}
