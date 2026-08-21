import React, { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout.jsx";
import CrudTable from "../../components/CrudTable.jsx";
import LoadingSpinner from "../../components/LoadingSpinner.jsx";
import { adminEducationService } from "../../services/adminService";

const FIELDS = [
  { name: "degree", label: "Degree", required: true },
  { name: "branch", label: "Branch" },
  { name: "institution", label: "Institution", required: true },
  { name: "university", label: "University" },
  { name: "startDate", label: "Start Date", type: "date" },
  { name: "endDate", label: "End Date", type: "date" },
  { name: "cgpa", label: "CGPA" },
  { name: "displayOrder", label: "Display Order", type: "number" },
];

export default function EducationManagement() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const { data } = await adminEducationService.list();
    setItems(data || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (payload) => {
    await adminEducationService.create(payload);
    await load();
  };
  const handleUpdate = async (id, payload) => {
    await adminEducationService.update(id, payload);
    await load();
  };
  const handleDelete = async (id) => {
    await adminEducationService.remove(id);
    await load();
  };

  return (
    <AdminLayout>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <CrudTable
          title="Education"
          items={items}
          fields={FIELDS}
          columns={[
            { key: "degree", label: "Degree" },
            { key: "institution", label: "Institution" },
            { key: "cgpa", label: "CGPA" },
          ]}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      )}
    </AdminLayout>
  );
}
