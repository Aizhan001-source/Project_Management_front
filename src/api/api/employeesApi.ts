import { api } from "../api";
import type { Employee } from "../../types/employees";

export const employeesApi = {
  getAll: async (): Promise<Employee[]> => {
    const { data } = await api.get(`/employees`);
    return data;
  },

  getById: async (id: string): Promise<Employee> => {
    const { data } = await api.get(`/employees/${id}`);
    return data;
  },
};