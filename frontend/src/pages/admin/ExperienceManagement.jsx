import React, { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout.jsx";
import CrudTable from "../../components/CrudTable.jsx";
import LoadingSpinner from "../../components/LoadingSpinner.jsx";
import { adminExperienceService } from "../../services/adminService";

const FIELDS = [
  { name: "type", label: "Type (INTERNSHIP or FREELANCE)", required: true },
  { name: "company", label: "Company", required: true },
  { name: "role", label: "Role", required: true },
  { name: "description", label: "Description", type: "textarea" },
  { name: "startDate", label: "Start Date", type: "date" },
  { name: "endDate", label: "End Date" },
  { name: "isCurrent", label: "Currently working here", type: "checkbox" },
  { name: "displayOrder", label: "Display Order", type: "number" },
];

export default function ExperienceManagement() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const { data } = await adminExperienceService.list();
    setItems(data || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (payload) => {
    await adminExperienceService.create(payload);
    await load();
  };
  const handleUpdate = async (id, payload) => {
    await adminExperienceService.update(id, payload);
    await load();
  };
  const handleDelete = async (id) => {
    await adminExperienceService.remove(id);
    await load();
  };

  return (
    <AdminLayout>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <CrudTable
          title="Experience"
          items={items}
          fields={FIELDS}
          columns={[
            { key: "role", label: "Role" },
            { key: "company", label: "Company" },
            { key: "type", label: "Type" },
            { key: "isCurrent", label: "Current", render: (i) => (i.isCurrent ? "Yes" : "No") },
          ]}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      )}
    </AdminLayout>
  );
}
