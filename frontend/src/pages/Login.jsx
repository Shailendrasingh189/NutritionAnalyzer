import { useState } from "react";
import { Navigate, useNavigate, Link } from "react-router-dom";
import { loginApi } from "../api/auth";
import { useAuthStore } from "../store/authStore/authContext.js";
import { useToastStore } from "../store/toastStore/toastContext.js";
import Button from "../components/Button";
import Input from "../components/Input";
import ErrorBox from "../components/ErrorBox";

const Login = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuthStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showSuccess } = useToastStore();

  if (isAuthenticated) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);
      setErrors([]);

      const data = await loginApi({ email, password });
      login({ token: data.token, user: data.user });
      showSuccess("Logged in successfully");
      navigate("/");
    } catch (error) {
      setErrors(
        error.details?.length
          ? error.details
          : [error.message || "Login failed"],
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 bg-white rounded-xl shadow-card border border-gray-100 p-6">
      <h1 className="text-2xl font-semibold text-gray-900">Login</h1>
      <div className="text-sm text-gray-600 mt-1">
        Access your recipes and dashboard
      </div>

      {errors.length > 0 && (
        <div className="mt-4">
          <ErrorBox title="Login failed" errors={errors} />
        </div>
      )}

      <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Logging in..." : "Login"}
        </Button>
      </form>

      <div className="text-sm text-gray-600 mt-4">
        Don’t have an account?{" "}
        <Link to="/signup" className="text-brand-600 font-medium">
          Sign up
        </Link>
      </div>
    </div>
  );
};

export default Login;
