import { useState } from "react";
import { Navigate, useNavigate, Link } from "react-router-dom";
import { signupApi } from "../api/auth";
import { useAuthStore } from "../store/authStore/authContext.js";
import { useToastStore } from "../store/toastStore/toastContext.js";
import Button from "../components/Button";
import Input from "../components/Input";
import ErrorBox from "../components/ErrorBox";

const Signup = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuthStore();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showSuccess } = useToastStore();

  if (isAuthenticated) return <Navigate to="/" replace />;

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setIsSubmitting(true);
      setErrors([]);

      const data = await signupApi({ name, email, password });
      login(data);
      showSuccess("Logged in successfully");
      navigate("/");
    } catch (error) {
      setErrors(error.details?.length ? error.details : [error.message || "Signup failed"]);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="max-w-md mx-auto mt-16 bg-white rounded-xl shadow-card border border-gray-100 p-6">
      <h1 className="text-2xl font-semibold text-gray-900">Create Account</h1>
      <div className="text-sm text-gray-600 mt-1">Start saving and analyzing your own recipes</div>

      {errors.length > 0 && <div className="mt-4"><ErrorBox title="Signup failed" errors={errors} /></div>}

      <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
        <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <Button className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Creating account..." : "Sign Up"}
        </Button>
      </form>

      <div className="text-sm text-gray-600 mt-4">
        Already have an account? <Link to="/login" className="text-brand-600 font-medium">Login</Link>
      </div>
    </div>
  );
}

export default Signup;