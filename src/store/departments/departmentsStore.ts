import { create } from "zustand";
import { departmentsApi } from "../../api/departments/departmentsApi";
import type { Department } from "../../types/departments";

type State = {
  departments: Department[];
  fetchDepartments: () => Promise<void>;
};

export const useDepartmentsStore = create<State>((set) => ({
  departments: [],

  fetchDepartments: async () => {
    const data = await departmentsApi.getAll();
    set({ departments: data });
  },
}));