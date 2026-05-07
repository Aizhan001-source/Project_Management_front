import { useEffect } from "react";
import { NavBar } from "./ui/NavBar";
import { ProjectsTable } from "./ui/ProjectsTable";
import { useProjectsStore } from "../../store/projects/projectsStore";
import { KpiCard } from "./ui/KpiCard";
import { StatBox } from "./ui/StatBox";

export const MainPage = () => {
  const {
    fetchStatistics,
    statistics,
    isStatsLoading,
  } = useProjectsStore();

  useEffect(() => {
    fetchStatistics();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />

      <main className="max-w-7xl mx-auto px-4 py-6">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <KpiCard
            title="Всего проектов"
            value={statistics?.total_projects ?? 0}
          />

          <KpiCard
            title="Бюджет использован (%)"
            value={`${statistics?.budget_utilization_percent ?? 0}%`}
          />

          <KpiCard
            title="Сотрудников"
            value={statistics?.total_employees_assigned ?? 0}
          />
        </div>

        <div className="bg-white rounded-xl shadow p-4 mb-6">
          <h3 className="text-lg font-semibold mb-4">
            Бюджет (общий обзор)
          </h3>

          {isStatsLoading ? (
            <p>Загрузка...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <StatBox
                label="Общий бюджет"
                value={statistics?.total_budget_allocated}
              />
              <StatBox
                label="Потрачено"
                value={statistics?.total_budget_spent}
              />
              <StatBox
                label="Часов выделено"
                value={statistics?.total_allocated_hours}
              />
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow p-4 mb-6">
          <h3 className="text-lg font-semibold mb-4">
            Проекты по отделам
          </h3>

          <div className="space-y-2">
            {statistics?.projects_by_department?.map((dep) => (
              <div
                key={dep.department_id}
                className="flex justify-between border-b py-2"
              >
                <span>{dep.department_name}</span>
                <span className="text-gray-600">
                  {dep.projects_count} проектов
                </span>
              </div>
            ))}
          </div>
        </div>

        <ProjectsTable />
      </main>
    </div>
  );
};