import { create } from "zustand";
import { projectsApi } from "../../api/projects/projectsApi";
import type {
  Project,
  ProjectStatistics,
  UpdateProjectPayload,
  ProjectCreateRequest,
} from "../../types/projects";

interface Employee {
  id: string;
  name: string;
  position: string;
  department_name: string;
}

interface ProjectsState {
  projects: Project[];
  statistics: ProjectStatistics | null;
  currentProject: Project | null;
  employees: Employee[];
  isLoading: boolean;
  isUpdating: boolean;
  editingProject: Project | null;
  isModalOpen: boolean;

  fetchProjects: () => Promise<void>;
  fetchStatistics: () => Promise<void>;
  fetchProjectById: (id: string) => Promise<void>;
  fetchEmployees: () => Promise<void>;
  createProject: (payload: ProjectCreateRequest) => Promise<void>;
  updateProject: (id: string, payload: UpdateProjectPayload) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  clearProject: () => void;
  openEditModal: (project: Project) => void;
  closeEditModal: () => void;
}

export const useProjectsStore = create<ProjectsState>((set) => ({
  projects: [],
  statistics: null,
  currentProject: null,
  employees: [],
  isLoading: false,
  isUpdating: false,
  editingProject: null,
  isModalOpen: false,

  fetchProjects: async () => {
    try {
      set({ isLoading: true });
      const data = await projectsApi.getAll();
      set({ projects: data });
    } catch (error) {
      console.error(error);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchStatistics: async () => {
    try {
      set({ isLoading: true });
      const data = await projectsApi.getStatistics();
      set({ statistics: data });
    } catch (error) {
      console.error(error);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchProjectById: async (id) => {
    try {
      set({ isLoading: true });
      const data = await projectsApi.getById(id);
      set({ currentProject: data });
    } catch (error) {
      console.error(error);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchEmployees: async () => {
    try {
      const data = await projectsApi.getEmployees();
      set({ employees: data });
    } catch (error) {
      console.error(error);
    }
  },

  createProject: async (payload) => {
    try {
      set({ isLoading: true });
      const created = await projectsApi.create(payload);
      set((state) => ({ projects: [...state.projects, created] }));
    } catch (error) {
      console.error(error);
    } finally {
      set({ isLoading: false });
    }
  },

  updateProject: async (id, payload) => {
    try {
      set({ isUpdating: true });
      const updated = await projectsApi.update(id, payload);
      set((state) => ({
        projects: state.projects.map((p) => (p.id === id ? updated : p)),
        currentProject: updated,
        isModalOpen: false,
        editingProject: null,
      }));
    } catch (error) {
      console.error(error);
    } finally {
      set({ isUpdating: false });
    }
  },

  deleteProject: async (id) => {
    try {
      await projectsApi.delete(id);
      set((state) => ({
        projects: state.projects.filter((p) => p.id !== id),
        currentProject:
          state.currentProject?.id === id ? null : state.currentProject,
      }));
    } catch (error) {
      console.error("Delete failed:", error);
    }
  },

  clearProject: () => set({ currentProject: null }),
  openEditModal: (project) => set({ editingProject: project, isModalOpen: true }),
  closeEditModal: () => set({ isModalOpen: false, editingProject: null }),
}));