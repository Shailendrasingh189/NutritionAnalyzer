import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore/authContext.js";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isBootstrapping } = useAuthStore();

  if (isBootstrapping) {
    return (
      <div className="max-w-[1240px] mx-auto px-6 py-10">
        <div className="bg-white rounded-lg shadow-card border border-gray-100 p-6 text-sm text-gray-600">
          Checking session...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
