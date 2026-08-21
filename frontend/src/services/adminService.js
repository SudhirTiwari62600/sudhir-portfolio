import api from "./api";

export const authService = {
  login: (email, password) => api.post("/auth/login", { email, password }),
};

export const adminProjectService = {
  list: () => api.get("/projects"),
  create: (payload) => api.post("/projects", payload),
  update: (id, payload) => api.put(`/projects/${id}`, payload),
  remove: (id) => api.delete(`/projects/${id}`),
};

export const adminExperienceService = {
  list: () => api.get("/experience"),
  create: (payload) => api.post("/experience", payload),
  update: (id, payload) => api.put(`/experience/${id}`, payload),
  remove: (id) => api.delete(`/experience/${id}`),
};

export const adminSkillService = {
  list: () => api.get("/skills"),
  create: (payload) => api.post("/skills", payload),
  update: (id, payload) => api.put(`/skills/${id}`, payload),
  remove: (id) => api.delete(`/skills/${id}`),
};

export const adminEducationService = {
  list: () => api.get("/education"),
  create: (payload) => api.post("/education", payload),
  update: (id, payload) => api.put(`/education/${id}`, payload),
  remove: (id) => api.delete(`/education/${id}`),
};

export const adminMessageService = {
  list: () => api.get("/contact"),
  markRead: (id) => api.patch(`/contact/${id}/read`),
  remove: (id) => api.delete(`/contact/${id}`),
};
