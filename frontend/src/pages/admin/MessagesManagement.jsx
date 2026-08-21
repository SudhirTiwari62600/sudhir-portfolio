import React, { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout.jsx";
import LoadingSpinner from "../../components/LoadingSpinner.jsx";
import { adminMessageService } from "../../services/adminService";

export default function MessagesManagement() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const load = async () => {
    const { data } = await adminMessageService.list();
    setItems(data || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleView = async (msg) => {
    setSelected(msg);
    if (msg.status !== "READ") {
      await adminMessageService.markRead(msg.id);
      await load();
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this message?")) return;
    await adminMessageService.remove(id);
    if (selected?.id === id) setSelected(null);
    await load();
  };

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold mb-6">Messages</h1>

      {loading ? (
        <LoadingSpinner />
      ) : items.length === 0 ? (
        <div className="card p-8 text-center text-sm text-text-secondary">No messages yet.</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr,0.9fr] gap-6">
          <div className="card overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-text-muted border-b border-bg-border">
                  <th className="py-3 px-4">Sender</th>
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((m) => (
                  <tr key={m.id} className="border-b border-bg-border/60 last:border-0">
                    <td className="py-3 px-4">{m.name}</td>
                    <td className="py-3 px-4">{m.subject}</td>
                    <td className="py-3 px-4">{m.createdAt ? new Date(m.createdAt).toLocaleDateString() : "—"}</td>
                    <td className="py-3 px-4">
                      <span className="badge">{m.status || "UNREAD"}</span>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button onClick={() => handleView(m)} className="text-accent-blueLight hover:text-accent-purpleLight text-xs font-semibold mr-4">
                        View
                      </button>
                      <button onClick={() => handleDelete(m.id)} className="text-red-400 hover:text-red-300 text-xs font-semibold">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card p-6">
            {selected ? (
              <>
                <h2 className="font-bold mb-1">{selected.subject}</h2>
                <p className="text-sm text-text-secondary mb-4">
                  {selected.name} &middot; {selected.email}
                </p>
                <p className="text-sm text-text-secondary leading-relaxed whitespace-pre-wrap">{selected.message}</p>
              </>
            ) : (
              <p className="text-sm text-text-secondary">Select a message to view its content.</p>
            )}
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
