import React, { useState } from "react";

/**
 * Generic CRUD manager: renders a table of items with Edit/Delete actions,
 * an "Add New" button, and a modal form built from a field schema.
 *
 * fields: [{ name, label, type: 'text'|'textarea'|'checkbox'|'date'|'number', required }]
 */
export default function CrudTable({
  title,
  columns, // [{ key, label, render? }]
  items,
  fields,
  onCreate,
  onUpdate,
  onDelete,
  emptyState = "No items yet. Add your first one.",
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null); // null = create mode
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const openCreate = () => {
    const initial = {};
    fields.forEach((f) => (initial[f.name] = f.type === "checkbox" ? false : ""));
    setForm(initial);
    setEditing(null);
    setFormError("");
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setForm({ ...item });
    setEditing(item);
    setFormError("");
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFormError("");
    try {
      if (editing) {
        await onUpdate(editing.id, form);
      } else {
        await onCreate(form);
      }
      setModalOpen(false);
    } catch (err) {
      setFormError(err?.response?.data?.message || "Failed to save. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.name || item.role || item.subject || "this item"}"?`)) return;
    await onDelete(item.id);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">{title}</h1>
        {onCreate ? (
          <button onClick={openCreate} className="btn-primary !py-2.5 !px-4 text-sm">
            Add New
          </button>
        ) : null}
      </div>

      <div className="card overflow-x-auto">
        {items.length === 0 ? (
          <p className="p-8 text-sm text-text-secondary text-center">{emptyState}</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-text-muted border-b border-bg-border">
                {columns.map((c) => (
                  <th key={c.key} className="py-3 px-4">
                    {c.label}
                  </th>
                ))}
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-bg-border/60 last:border-0">
                  {columns.map((c) => (
                    <td key={c.key} className="py-3 px-4 align-top">
                      {c.render ? c.render(item) : String(item[c.key] ?? "—")}
                    </td>
                  ))}
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    {onUpdate ? (
                      <button
                        onClick={() => openEdit(item)}
                        className="text-accent-blueLight hover:text-accent-purpleLight text-xs font-semibold mr-4"
                      >
                        Edit
                      </button>
                    ) : null}
                    {onDelete ? (
                      <button
                        onClick={() => handleDelete(item)}
                        className="text-red-400 hover:text-red-300 text-xs font-semibold"
                      >
                        Delete
                      </button>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          role="dialog"
          aria-modal="true"
        >
          <form onSubmit={handleSubmit} className="card w-full max-w-lg p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
            <h2 className="text-lg font-bold mb-5">{editing ? "Edit" : "Add"} {title.replace(/s$/, "")}</h2>

            {formError ? (
              <div role="alert" className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
                {formError}
              </div>
            ) : null}

            <div className="space-y-4 mb-6">
              {fields.map((f) => (
                <div key={f.name}>
                  {f.type !== "checkbox" ? (
                    <label htmlFor={f.name} className="block text-sm font-medium text-text-secondary mb-1.5">
                      {f.label}
                    </label>
                  ) : null}

                  {f.type === "textarea" ? (
                    <textarea
                      id={f.name}
                      name={f.name}
                      rows={3}
                      required={f.required}
                      value={form[f.name] ?? ""}
                      onChange={handleChange}
                      className="input-field resize-none"
                    />
                  ) : f.type === "checkbox" ? (
                    <label className="flex items-center gap-2 text-sm text-text-secondary">
                      <input
                        type="checkbox"
                        name={f.name}
                        checked={!!form[f.name]}
                        onChange={handleChange}
                        className="h-4 w-4 rounded border-bg-border"
                      />
                      {f.label}
                    </label>
                  ) : (
                    <input
                      id={f.name}
                      name={f.name}
                      type={f.type || "text"}
                      required={f.required}
                      value={form[f.name] ?? ""}
                      onChange={handleChange}
                      className="input-field"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="btn-primary flex-1 disabled:opacity-60">
                {saving ? "Saving..." : "Save"}
              </button>
              <button type="button" onClick={closeModal} className="btn-outline flex-1">
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
}
