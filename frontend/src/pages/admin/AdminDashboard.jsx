import React, { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout.jsx";
import LoadingSpinner from "../../components/LoadingSpinner.jsx";
import {
  adminProjectService,
  adminExperienceService,
  adminSkillService,
  adminMessageService,
} from "../../services/adminService";

function StatCard({ label, value }) {
  return (
    <div className="card p-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-text-muted mb-2">{label}</p>
      <p className="text-3xl font-extrabold bg-clip-text text-transparent bg-brand-gradient">{value}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [stats, setStats] = useState({ projects: 0, experience: 0, skills: 0, messages: 0 });
  const [recentMessages, setRecentMessages] = useState([]);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const [projects, experience, skills, messages] = await Promise.all([
          adminProjectService.list(),
          adminExperienceService.list(),
          adminSkillService.list(),
          adminMessageService.list(),
        ]);
        if (!mounted) return;
        setStats({
          projects: projects.data?.length || 0,
          experience: experience.data?.length || 0,
          skills: skills.data?.length || 0,
          messages: messages.data?.length || 0,
        });
        setRecentMessages((messages.data || []).slice(0, 5));
      } catch (err) {
        if (mounted) setError("Could not load dashboard data. Is the backend running?");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {error ? (
        <div role="alert" className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      ) : null}

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            <StatCard label="Total Projects" value={stats.projects} />
            <StatCard label="Total Experience" value={stats.experience} />
            <StatCard label="Total Skills" value={stats.skills} />
            <StatCard label="Total Messages" value={stats.messages} />
          </div>

          <div className="card p-6">
            <h2 className="font-bold mb-4">Recent Messages</h2>
            {recentMessages.length === 0 ? (
              <p className="text-sm text-text-secondary">No messages yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-text-muted border-b border-bg-border">
                      <th className="py-2 pr-4">Sender</th>
                      <th className="py-2 pr-4">Email</th>
                      <th className="py-2 pr-4">Subject</th>
                      <th className="py-2 pr-4">Date</th>
                      <th className="py-2 pr-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentMessages.map((m) => (
                      <tr key={m.id} className="border-b border-bg-border/60">
                        <td className="py-2.5 pr-4">{m.name}</td>
                        <td className="py-2.5 pr-4">{m.email}</td>
                        <td className="py-2.5 pr-4">{m.subject}</td>
                        <td className="py-2.5 pr-4">
                          {m.createdAt ? new Date(m.createdAt).toLocaleDateString() : "—"}
                        </td>
                        <td className="py-2.5 pr-4">
                          <span className="badge">{m.status || "UNREAD"}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </AdminLayout>
  );
}
