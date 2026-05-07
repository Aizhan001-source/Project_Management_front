import { useEffect, useState } from "react";
import { useProjectsStore } from "../../../store/projects/projectsStore";
import type {
  UpdateProjectPayload,
  ProjectStatus,
  EmployeeAssignment,
} from "../../../types/projects";

const STATUS_OPTIONS: ProjectStatus[] = [
  "planning",
  "in_progress",
  "completed",
  "cancelled",
];

export const UpdateProjectModal = () => {
  const {
    isModalOpen,
    editingProject,
    closeEditModal,
    updateProject,
    isUpdating,
    employees,
    fetchEmployees,
  } = useProjectsStore();

  const [form, setForm] = useState<UpdateProjectPayload>({
    title: "",
    description: "",
    status: "planning",
    budget_spent: 0,
    end_date: "",
    employee_assignments: [],
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    if (!editingProject) return;
    setForm({
      title: editingProject.title ?? "",
      description: editingProject.description ?? "",
      status: editingProject.status,
      budget_spent: editingProject.budget_spent ?? 0,
      end_date: editingProject.end_date
        ? editingProject.end_date.slice(0, 16)
        : "",
      employee_assignments: [],
    });
  }, [editingProject]);

  if (!isModalOpen || !editingProject) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "budget_spent" ? Number(value) : value,
    }));
  };

  const handleAssignmentEmployeeChange = (index: number, employee_id: string) => {
    const updated = [...(form.employee_assignments ?? [])];
    updated[index] = { ...updated[index], employee_id };
    setForm((prev) => ({ ...prev, employee_assignments: updated }));
  };

  const handleAssignmentHoursChange = (index: number, hours: string) => {
    const updated = [...(form.employee_assignments ?? [])];
    updated[index] = { ...updated[index], hours_allocated: Number(hours) };
    setForm((prev) => ({ ...prev, employee_assignments: updated }));
  };

  const addAssignment = () => {
    setForm((prev) => ({
      ...prev,
      employee_assignments: [
        ...(prev.employee_assignments ?? []),
        { employee_id: "", hours_allocated: 0 },
      ],
    }));
  };

  const removeAssignment = (index: number) => {
    setForm((prev) => ({
      ...prev,
      employee_assignments: (prev.employee_assignments ?? []).filter(
        (_, i) => i !== index
      ),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: UpdateProjectPayload = {
      ...form,
      end_date: form.end_date ? new Date(form.end_date).toISOString() : "",
    };
    updateProject(editingProject.id, payload);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">Обновить проект</h2>
          <button onClick={closeEditModal} className="text-gray-400 hover:text-gray-600 text-xl">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto px-6 py-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Название</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Описание</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Статус</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Бюджет ($)</label>
              <input
                name="budget_spent"
                type="number"
                value={form.budget_spent}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Дата окончания</label>
            <input
              name="end_date"
              type="datetime-local"
              value={form.end_date ?? ""}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">Сотрудники</label>
              <button
                type="button"
                onClick={addAssignment}
                className="text-xs text-blue-600 hover:underline"
              >
                + Добавить
              </button>
            </div>

            <div className="space-y-2">
              {form.employee_assignments?.map((a: EmployeeAssignment, i: number) => (
                <div key={i} className="flex gap-2 items-center">
                  <select
                    value={a.employee_id}
                    onChange={(e) => handleAssignmentEmployeeChange(i, e.target.value)}
                    className="flex-1 border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">— Выберите сотрудника —</option>
                    {employees.map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name} ({emp.position}, {emp.department_name})
                      </option>
                    ))}
                  </select>

                  <input
                    type="number"
                    placeholder="Часы"
                    value={a.hours_allocated}
                    onChange={(e) => handleAssignmentHoursChange(i, e.target.value)}
                    className="w-20 border rounded-lg px-3 py-2 text-sm"
                  />

                  <button
                    type="button"
                    onClick={() => removeAssignment(i)}
                    className="text-red-500 text-lg"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t">
            <button
              type="button"
              onClick={closeEditModal}
              className="px-4 py-2 text-sm border rounded-lg"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={isUpdating}
              className="px-4 py-2 text-sm bg-blue-500 text-white rounded-lg disabled:opacity-50"
            >
              {isUpdating ? "Сохранение..." : "Сохранить"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};