import { NavLink, useNavigate } from "react-router-dom";
import { logout } from "../utils/auth";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkClass =
    "block px-4 py-2 rounded-lg font-medium";

  return (
    <nav className="px-5 py-4 bg-white/80 backdrop-blur-xl shadow-lg sticky top-0 z-50">
      <div className="flex justify-between items-center">
        <h1 className="text-lg font-bold text-indigo-600">
          AI Travel Planner ✈️
        </h1>

        {/* MOBILE BUTTONS */}
        <div className="flex gap-2 md:hidden">
          <button onClick={() => setDark(!dark)}>
            {dark ? "☀️" : "🌙"}
          </button>
          <button onClick={() => setOpen(!open)}>☰</button>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-4 items-center">
          <NavLink to="/home" className={linkClass}>Home</NavLink>
          <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
          <NavLink to="/profile" className={linkClass}>Profile</NavLink>

          <button onClick={() => setDark(!dark)}>
            {dark ? "☀️" : "🌙"}
          </button>

          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded-lg"
          >
            Logout
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="mt-4 flex flex-col gap-2 md:hidden">
          <NavLink to="/home" onClick={() => setOpen(false)} className={linkClass}>Home</NavLink>
          <NavLink to="/dashboard" onClick={() => setOpen(false)} className={linkClass}>Dashboard</NavLink>
          <NavLink to="/profile" onClick={() => setOpen(false)} className={linkClass}>Profile</NavLink>

          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded-lg"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
