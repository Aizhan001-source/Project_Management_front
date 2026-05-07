import { api } from "../api";
import type { Department } from "../../types/departments";

export const departmentsApi = {
  getAll: async (): Promise<Department[]> => {
    const res = await api.get("/departments/api/departments");
    return res.data;
  }
};  