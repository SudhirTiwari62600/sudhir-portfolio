import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";

import Home from "./pages/Home.jsx";
import Experience from "./pages/Experience.jsx";
import Education from "./pages/Education.jsx";
import Fundamentals from "./pages/Fundamentals.jsx";
import Coding from "./pages/Coding.jsx";
import Contact from "./pages/Contact.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";

import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import ProjectsManagement from "./pages/admin/ProjectsManagement.jsx";
import ExperienceManagement from "./pages/admin/ExperienceManagement.jsx";
import SkillsManagement from "./pages/admin/SkillsManagement.jsx";
import EducationManagement from "./pages/admin/EducationManagement.jsx";
import MessagesManagement from "./pages/admin/MessagesManagement.jsx";

function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Public site */}
      <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
      <Route path="/experience" element={<PublicLayout><Experience /></PublicLayout>} />
      <Route path="/education" element={<PublicLayout><Education /></PublicLayout>} />
      <Route path="/fundamentals" element={<PublicLayout><Fundamentals /></PublicLayout>} />
      <Route path="/coding" element={<PublicLayout><Coding /></PublicLayout>} />
      <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />

      {/* Admin */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/projects"
        element={
          <ProtectedRoute>
            <ProjectsManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/experience"
        element={
          <ProtectedRoute>
            <ExperienceManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/skills"
        element={
          <ProtectedRoute>
            <SkillsManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/education"
        element={
          <ProtectedRoute>
            <EducationManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/messages"
        element={
          <ProtectedRoute>
            <MessagesManagement />
          </ProtectedRoute>
        }
      />

      {/* 404 */}
      <Route
        path="*"
        element={
          <PublicLayout>
            <div className="section text-center">
              <h1 className="section-title mb-3">404</h1>
              <p className="text-text-secondary">Page not found.</p>
            </div>
          </PublicLayout>
        }
      />
    </Routes>
  );
}
