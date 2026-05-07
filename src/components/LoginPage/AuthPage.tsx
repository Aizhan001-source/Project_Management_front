import { useState } from "react";
import { LoginForm } from "./ui/LoginForm";
import { useNavigate } from "react-router-dom";
import { RegisterForm } from "./ui/RegisterForm";
import { useAuthStore } from "../../store/users/AuthStore";
import type { UserLogin, UserRegister } from "../../types/user";

export const AuthPage = () => {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);

  const login = useAuthStore((state) => state.login);
  const register = useAuthStore((state) => state.register);

  const isLoading = useAuthStore((state) => state.isLoading);
  const error = useAuthStore((state) => state.error);

  const handleLogin = async (data: UserLogin) => {
    await login(data);
    navigate("/main");
  };

  const handleRegister = async (data: UserRegister) => {
    await register(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-indigo-200">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        {isRegister ? (
          <RegisterForm onSubmit={handleRegister} isLoading={isLoading} />
        ) : (
          <LoginForm onSubmit={handleLogin} isLoading={isLoading} />
        )}

        {error && (
          <p className="text-center text-sm text-red-500 mt-2">
            {error}
          </p>
        )}

        <p
          className="text-center mt-4 text-sm text-indigo-600 cursor-pointer"
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister
            ? "Already have an account? Login"
            : "Don't have an account? Register"}
        </p>
      </div>
    </div>
  );
};