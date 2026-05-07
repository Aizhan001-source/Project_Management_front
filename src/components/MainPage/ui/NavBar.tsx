import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuthStore } from "../../../store/users/AuthStore";
import { useProjectsStore } from "../../../store/projects/projectsStore";
import { useDepartmentsStore } from "../../../store/departments/departmentsStore";

import type { CreateProjectRequest } from "../../../types/projects";

export const NavBar = () => {
  const navigate = useNavigate();

  const logout = useAuthStore((state) => state.logout);
  const createProject = useProjectsStore((state) => state.createProject);

  const departments = useDepartmentsStore((s) => s.departments);
  const fetchDepartments = useDepartmentsStore((s) => s.fetchDepartments);

  const [open, setOpen] = useState(false);

  const [form, setForm] = useState<CreateProjectRequest>({
    title: "",
    description: "",
    status: "planning",
    budget_spent: 0,
    start_date: "",
    end_date: null,
    department_id: "",
    employee_assignments: [],
  });

  useEffect(() => {
    fetchDepartments();
  }, [fetchDepartments]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleSubmit = async () => {
    try {
      await createProject(form);
      await useProjectsStore.getState().fetchProjects();

      setForm({
        title: "",
        description: "",
        status: "planning",
        budget_spent: 0,
        start_date: "",
        end_date: null,
        department_id: "",
        employee_assignments: [],
      });

      setOpen(false);
      navigate("/main");
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <header className="w-full bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1
          className="text-lg font-semibold cursor-pointer"
          onClick={() => navigate("/")}
        >
          Dashboard
        </h1>

        <div className="flex gap-3">
          <button
            onClick={() => setOpen(true)}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            + Create Project
          </button>

          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">
              Create Project
            </h2>

            <div className="flex flex-col gap-3">
              <input
                placeholder="Title"
                className="border p-2 rounded"
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
              />

              <textarea
                placeholder="Description"
                className="border p-2 rounded"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />

              <select
                className="border p-2 rounded"
                value={form.department_id}
                onChange={(e) =>
                  setForm({
                    ...form,
                    department_id: e.target.value,
                  })
                }
              >
                <option value="">Select department</option>

                {departments.map((dep) => (
                  <option key={dep.id} value={dep.id}>
                    {dep.name}
                  </option>
                ))}
              </select>

              <input
                type="datetime-local"
                className="border p-2 rounded"
                value={form.start_date}
                onChange={(e) =>
                  setForm({
                    ...form,
                    start_date: e.target.value,
                  })
                }
              />

              <select
                className="border p-2 rounded"
                value={form.status}
                onChange={(e) =>
                  setForm({
                    ...form,
                    status:
                      e.target.value as CreateProjectRequest["status"],
                  })
                }
              >
                <option value="planning">Planning</option>
                <option value="in_progress">In progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 mt-5">
              <button
                onClick={() => setOpen(false)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};