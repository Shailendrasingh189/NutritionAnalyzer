import { NavLink, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore/authContext.js";

const navItem = ({ isActive }) =>
  `text-sm px-3 py-2 rounded-md transition ${
    isActive ? "bg-white/15 text-white" : "text-white/90 hover:bg-white/10"
  }`;

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="bg-brand-600 shadow">
      <div className="max-w-layout mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3 text-white font-semibold">
          <div className="w-9 h-9 rounded-lg bg-white/15 grid place-items-center">
            ✳
          </div>
          <div>
            <div className="leading-tight">Nutrition Recipe Analyzer</div>
            <div className="text-xs text-white/70 -mt-0.5">Dashboard</div>
          </div>
        </div>

        <nav className="flex items-center gap-2">
          <NavLink to="/" className={navItem}>
            Dashboard
          </NavLink>
          <NavLink to="/create" className={navItem}>
            Create
          </NavLink>
          <NavLink to="/recipes" className={navItem}>
            My Recipes
          </NavLink>
          <NavLink to="/analysis" className={navItem}>
            Analysis
          </NavLink>
          <NavLink to="/suggestions" className={navItem}>
            Suggestions
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <div className="text-right text-white">
            <div className="text-sm font-medium">{user?.name || "User"}</div>
            <div className="text-xs text-white/75">{user?.email || ""}</div>
          </div>
          <button
            onClick={handleLogout}
            className="text-sm px-3 py-2 rounded-md bg-white/10 text-white hover:bg-white/20 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
