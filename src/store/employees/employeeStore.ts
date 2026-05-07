import { create } from "zustand";
import type { Employee } from "../../types/employees";
import { employeesApi } from "../../api/employees/employee";

interface EmployeeState {
  employees: Employee[];
  isLoading: boolean;

  fetchEmployees: () => Promise<void>;
}

export const useEmployeeStore = create<EmployeeState>((set) => ({
  employees: [],
  isLoading: false,

  fetchEmployees: async () => {
    set({ isLoading: true });

    try {
      const data = await employeesApi.getAll();
      set({ employees: data });
    } finally {
      set({ isLoading: false });
    }
  },
}));