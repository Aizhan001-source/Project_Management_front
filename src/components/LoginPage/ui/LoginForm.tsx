import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { UserLogin } from "../../../types/user";
import { validateLogin } from "../../../utils/validators/user_validators";

interface Props {
  onSubmit: (data: UserLogin) => Promise<void> | void;
  isLoading?: boolean;
}

export const LoginForm = ({ onSubmit, isLoading }: Props) => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState<{
    email?: string | null;
    password?: string | null;
  }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    const { emailError, passwordError } = validateLogin(email, password);

    if (emailError || passwordError) {
      setErrors({
        email: emailError,
        password: passwordError,
      });
      return;
    }

    setErrors({});

    try {
      await onSubmit({ email, password });

      navigate("");
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <h2 className="text-2xl font-bold text-center">Login</h2>

      <div>
        <input
          className={`w-full p-3 border rounded-lg ${
            errors.email ? "border-red-500" : "border-gray-300"
          }`}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email}</p>
        )}
      </div>

      <div>
        <input
          className={`w-full p-3 border rounded-lg ${
            errors.password ? "border-red-500" : "border-gray-300"
          }`}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {errors.password && (
          <p className="text-red-500 text-sm mt-1">{errors.password}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-indigo-600 text-white p-3 rounded-lg disabled:opacity-50"
      >
        {isLoading ? "Loading..." : "Login"}
      </button>
    </form>
  );
};