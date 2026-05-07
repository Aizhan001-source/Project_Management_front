import { api } from "../api";

import type {
  Project,
  ProjectStatistics,
  UpdateProjectPayload,
  ProjectCreateRequest,
} from "../../types/projects";

export const projectsApi = {
  getAll: async (): Promise<Project[]> => {
    const response = await api.get("/projects/");
    return response.data;
  },

  getById: async (id: string): Promise<Project> => {
    const response = await api.get(`/projects/${id}`);
    return response.data;
  },

  create: async (payload: ProjectCreateRequest): Promise<Project> => {
    const response = await api.post("/projects/create", payload);
    return response.data;
  },

  update: async (id: string, payload: UpdateProjectPayload): Promise<Project> => {
    const response = await api.put(`/projects/${id}`, payload);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/projects/projects/${id}`); 
},
  getStatistics: async (): Promise<ProjectStatistics> => {
    const response = await api.get("/projects/statistics");
    return response.data;
  },
  getEmployees: async () => {
    const response = await api.get("/employees/");
    return response.data;
},
};