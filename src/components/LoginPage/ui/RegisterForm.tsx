import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { UserRegister } from "../../../types/user";
import {validateFirstName, validateLastName, validateEmail, validatePassword,} 
from "../../../utils/validators/user_validators";

interface Props {
  onSubmit: (data: UserRegister) => Promise<void> | void;
  isLoading?: boolean;
  onSuccess?: () => void;
}

export const RegisterForm = ({
  onSubmit,
  isLoading,
  onSuccess,
}: Props) => {
  const navigate = useNavigate();

  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState<{
    first_name?: string | null;
    last_name?: string | null;
    email?: string | null;
    password?: string | null;
  }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    const firstNameError = validateFirstName(first_name);
    const lastNameError = validateLastName(last_name);
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    if (firstNameError || lastNameError || emailError || passwordError) {
      setErrors({
        first_name: firstNameError,
        last_name: lastNameError,
        email: emailError,
        password: passwordError,
      });
      return;
    }

    setErrors({});

    try {
      await onSubmit({
        first_name,
        last_name,
        email,
        password,
      });

      navigate("/");
      
      onSuccess?.();
    } catch (err) {
      console.error("Register failed:", err);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <h2 className="text-2xl font-bold text-center">Register</h2>

      <div>
        <input
          className={`w-full p-3 border rounded-lg ${
            errors.first_name ? "border-red-500" : "border-gray-300"
          }`}
          placeholder="First name"
          value={first_name}
          onChange={(e) => setFirstName(e.target.value)}
        />
        {errors.first_name && (
          <p className="text-red-500 text-sm mt-1">
            {errors.first_name}
          </p>
        )}
      </div>

      <div>
        <input
          className={`w-full p-3 border rounded-lg ${
            errors.last_name ? "border-red-500" : "border-gray-300"
          }`}
          placeholder="Last name"
          value={last_name}
          onChange={(e) => setLastName(e.target.value)}
        />
        {errors.last_name && (
          <p className="text-red-500 text-sm mt-1">
            {errors.last_name}
          </p>
        )}
      </div>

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
          <p className="text-red-500 text-sm mt-1">
            {errors.email}
          </p>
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
          <p className="text-red-500 text-sm mt-1">
            {errors.password}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-indigo-600 text-white p-3 rounded-lg disabled:opacity-50"
      >
        {isLoading ? "Loading..." : "Register"}
      </button>
    </form>
  );
};