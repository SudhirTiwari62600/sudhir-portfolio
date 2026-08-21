import React, { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout.jsx";
import CrudTable from "../../components/CrudTable.jsx";
import LoadingSpinner from "../../components/LoadingSpinner.jsx";
import { adminProjectService } from "../../services/adminService";

const FIELDS = [
  { name: "name", label: "Project Name", required: true },
  { name: "description", label: "Description", type: "textarea", required: true },
  { name: "problemSolved", label: "Problem Solved", type: "textarea" },
  { name: "technologies", label: "Technologies (comma-separated)", required: true },
  { name: "githubUrl", label: "GitHub URL", required: true },
  { name: "liveDemoUrl", label: "Live Demo URL (optional)" },
  { name: "displayOrder", label: "Display Order", type: "number" },
];

export default function ProjectsManagement() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const { data } = await adminProjectService.list();
    setItems(data || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (payload) => {
    await adminProjectService.create(payload);
    await load();
  };
  const handleUpdate = async (id, payload) => {
    await adminProjectService.update(id, payload);
    await load();
  };
  const handleDelete = async (id) => {
    await adminProjectService.remove(id);
    await load();
  };

  return (
    <AdminLayout>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <CrudTable
          title="Projects"
          items={items}
          fields={FIELDS}
          columns={[
            { key: "name", label: "Name" },
            { key: "githubUrl", label: "GitHub" },
            { key: "liveDemoUrl", label: "Live Demo", render: (i) => (i.liveDemoUrl ? i.liveDemoUrl : "—") },
            { key: "displayOrder", label: "Order" },
          ]}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      )}
    </AdminLayout>
  );
}
