import { api } from "../api";
import type {AuthResponse, RegisterResponse, UserLogin, UserRegister} from "../../types/user";

export const authApi = {
  login: async (data: UserLogin): Promise<AuthResponse> => {
    const res = await api.post("/users/login", data);
    return res.data;
  },

  register: async (data: UserRegister): Promise<RegisterResponse> => {
    const res = await api.post("/users/register", data);
    return res.data;
  },
};