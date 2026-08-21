import React, { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout.jsx";
import CrudTable from "../../components/CrudTable.jsx";
import LoadingSpinner from "../../components/LoadingSpinner.jsx";
import { adminSkillService } from "../../services/adminService";

const FIELDS = [
  { name: "category", label: "Category (Frontend / Backend / Database / CS Fundamentals / Tools)", required: true },
  { name: "name", label: "Skill Name", required: true },
  { name: "displayOrder", label: "Display Order", type: "number" },
];

export default function SkillsManagement() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const { data } = await adminSkillService.list();
    setItems(data || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (payload) => {
    await adminSkillService.create(payload);
    await load();
  };
  const handleUpdate = async (id, payload) => {
    await adminSkillService.update(id, payload);
    await load();
  };
  const handleDelete = async (id) => {
    await adminSkillService.remove(id);
    await load();
  };

  return (
    <AdminLayout>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <CrudTable
          title="Skills"
          items={items}
          fields={FIELDS}
          columns={[
            { key: "category", label: "Category" },
            { key: "name", label: "Name" },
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
