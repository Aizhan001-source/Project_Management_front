// src/components/MainPage/ui/ProjectsTable.tsx

import { useEffect } from "react";
import { useProjectsStore } from "../../../store/projects/projectsStore";
import { UpdateProjectModal } from "./UpdateProjectModal";

export const ProjectsTable = () => {
  const {
    projects,
    statistics,
    fetchProjects,
    fetchStatistics,
    deleteProject,
    openEditModal,
    isLoading,
  } = useProjectsStore();

  useEffect(() => {
    fetchProjects();
    fetchStatistics();
  }, []);

  return (
    <div className="space-y-6">
      <UpdateProjectModal />

      {/* ===== STATISTICS ===== */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Всего проектов</p>
          <h3 className="text-2xl font-bold">
            {statistics?.total_projects ?? 0}
          </h3>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Общий бюджет</p>
          <h3 className="text-2xl font-bold">
            ${(statistics?.total_budget_allocated ?? 0).toLocaleString()}
          </h3>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Сотрудников</p>
          <h3 className="text-2xl font-bold">
            {statistics?.total_employees_assigned ?? 0}
          </h3>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Часов</p>
          <h3 className="text-2xl font-bold">
            {statistics?.total_allocated_hours ?? 0}
          </h3>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Проекты</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="p-2">Название</th>
                <th className="p-2">Статус</th>
                <th className="p-2">Департамент</th>
                <th className="p-2">Бюджет</th>
                <th className="p-2">Прогресс</th>
                <th className="p-2">Задачи</th>
                <th className="p-2">Сотрудники</th>
                <th className="p-2">Часы</th>
                <th className="p-2">Действия</th>
              </tr>
            </thead>

            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={9} className="p-4 text-center">
                    Загрузка...
                  </td>
                </tr>
              ) : projects.length === 0 ? (
                <tr>
                  <td colSpan={9} className="p-4 text-center text-gray-500">
                    Проекты не найдены
                  </td>
                </tr>
              ) : (
                projects.map((p) => (
                  <tr key={p.id} className="border-b">
                    <td className="p-2 font-medium">{p.title ?? "—"}</td>

                    <td className="p-2">
                      <span className="px-2 py-1 rounded bg-gray-100 text-xs">
                        {p.status ?? "—"}
                      </span>
                    </td>

                    <td className="p-2">{p.department?.name ?? "—"}</td>

                    <td className="p-2">
                      ${(p.department?.budget_allocated ?? 0).toLocaleString()}
                    </td>

                    <td className="p-2">{p.completion_percentage ?? 0}%</td>

                    <td className="p-2">
                      {p.tasks_completed ?? 0}/{p.tasks_total ?? 0}
                    </td>

                    <td className="p-2">{p.total_employees ?? 0}</td>

                    <td className="p-2">{p.total_allocated_hours ?? 0}</td>

                    <td className="p-2 flex gap-2">
                      <button
                        className="px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600"
                        onClick={() => openEditModal(p)}
                      >
                        Обновить
                      </button>

                      <button
                        className="px-2 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600"
                        onClick={() => deleteProject(p.id)}
                      >
                        Удалить
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};