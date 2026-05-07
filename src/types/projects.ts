export type ProjectStatus =
  | "planning"
  | "in_progress"
  | "completed"
  | "cancelled";

export interface Department {
  id: string;

  name: string;

  budget_allocated: number;

  head_name: string;
}

export interface EmployeeAssignment {
  employee_id: string;
  hours_allocated: number;
}

export interface Project {
  id: string;

  title: string;

  description: string;

  status: ProjectStatus;

  budget_spent: number;

  start_date: string;

  end_date: string | null;

  department: Department;

  total_employees: number;

  total_allocated_hours: number;

  tasks_completed: number;

  tasks_total: number;

  completion_percentage: number;
}


export interface ProjectCreateRequest {
  title: string;

  description: string;

  status: ProjectStatus;

  budget_spent: number;

  start_date: string;

  end_date: string;

  department_id: string;

  employee_assignments: EmployeeAssignment[];
}


export interface ProjectUpdateRequest {
  title?: string;

  description?: string;

  status?: ProjectStatus;

  budget_spent?: number;

  end_date?: string | null;

  employee_assignments?: EmployeeAssignment[];
}


export interface ProjectsByDepartment {
  department_id: string;

  department_name: string;

  projects_count: number;

  total_budget_allocated: number;

  total_budget_spent: number;

  avg_completion: number;
}

export interface ProjectBudgetOverview {
  project_id: string;

  title: string;

  budget_allocated: number;

  budget_spent: number;

  remaining_budget: number;

  team_cost: number;
}

export interface ProjectStatistics {
  total_projects: number;

  completed_projects: number;

  in_progress_projects: number;

  cancelled_projects: number;

  planning_projects: number;

  total_budget_allocated: number;

  total_budget_spent: number;

  budget_utilization_percent: number;

  total_employees_assigned: number;

  average_team_size: number;

  total_allocated_hours: number;

  projects_by_department: ProjectsByDepartment[];

  projects_budget_overview: ProjectBudgetOverview[];
}

export interface UpdateProjectPayload {
  title: string;
  description: string;
  status: ProjectStatus;
  budget_spent: number;
  end_date: string;
  employee_assignments: EmployeeAssignment[];
}