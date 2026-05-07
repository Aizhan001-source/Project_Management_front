import { create } from "zustand";
import { authApi } from "../../api/users/authApi";
import type {
  UserLogin,
  UserRegister,
  RegisterResponse,
  User
} from "../../types/user";

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;

  login: (data: UserLogin) => Promise<void>;
  register: (data: UserRegister) => Promise<void>;
  logout: () => void;
}

const normalizeError = (error: any): string => {
  const detail = error?.response?.data?.detail;

  if (!detail) return "Ошибка сервера";
  if (typeof detail === "string") return detail;

  if (Array.isArray(detail)) {
    return detail.map((e: any) => e?.msg || "Ошибка").join(", ");
  }

  if (typeof detail === "object") {
    return detail?.msg || "Ошибка";
  }

  return "Ошибка";
};

const getStoredUser = (): User | null => {
  try {
    const data = localStorage.getItem("user");
    if (!data) return null;
    return JSON.parse(data);
  } catch {
    localStorage.removeItem("user");
    return null;
  }
};

export const useAuthStore = create<AuthState>((set) => ({
  user: getStoredUser(),
  token: localStorage.getItem("token"),
  isLoading: false,
  error: null,

  login: async (data) => {
    set({ isLoading: true, error: null });

    try {
      const { access_token, user } = await authApi.login(data);

      localStorage.setItem("token", access_token);
      localStorage.setItem("user", JSON.stringify(user));

      set({
        token: access_token,
        user,
        isLoading: false,
        error: null,
      });
    } catch (error: any) {
      set({
        error: normalizeError(error),
        isLoading: false,
      });
    }
  },

  register: async (data) => {
    set({ isLoading: true, error: null });

    try {
      const res: RegisterResponse = await authApi.register(data);

      if (res.access_token) {
        localStorage.setItem("token", res.access_token);
      }

      localStorage.setItem("user", JSON.stringify(res.user));

      set({
        user: res.user,
        token: res.access_token ?? null,
        isLoading: false,
        error: null,
      });
    } catch (error: any) {
      set({
        error: normalizeError(error),
        isLoading: false,
      });
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    set({
      user: null,
      token: null,
      error: null,
      isLoading: false,
    });
  },
}));