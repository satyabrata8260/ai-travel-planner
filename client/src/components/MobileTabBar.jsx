import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function MobileTabBar() {
  const navigate = useNavigate();

  const baseClass =
    "flex flex-col items-center text-xs transition";

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-t dark:border-slate-700 shadow md:hidden">
      <div className="flex justify-around py-2">

        {/* HOME */}
        <NavLink to="/home">
          {({ isActive }) => (
            <motion.div
              whileTap={{ scale: 0.85 }}
              animate={{
                y: isActive ? -6 : 0,
                color: isActive ? "#6366f1" : "#6b7280",
              }}
              className={baseClass}
            >
              <span className="text-lg">🏠</span>
              <span>Home</span>
              {isActive && (
                <motion.div
                  layoutId="tab-indicator"
                  className="w-1 h-1 rounded-full bg-indigo-500 mt-1"
                />
              )}
            </motion.div>
          )}
        </NavLink>

        {/* DASHBOARD */}
        <NavLink to="/dashboard">
          {({ isActive }) => (
            <motion.div
              whileTap={{ scale: 0.85 }}
              animate={{
                y: isActive ? -6 : 0,
                color: isActive ? "#6366f1" : "#6b7280",
              }}
              className={baseClass}
            >
              <span className="text-lg">📊</span>
              <span>Trips</span>
              {isActive && (
                <motion.div
                  layoutId="tab-indicator"
                  className="w-1 h-1 rounded-full bg-indigo-500 mt-1"
                />
              )}
            </motion.div>
          )}
        </NavLink>

        {/* CREATE */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          whileHover={{ scale: 1.05 }}
          onClick={() => navigate("/create-trip")}
          className="flex flex-col items-center text-xs text-indigo-600 font-semibold"
        >
          <motion.div
            animate={{ y: -6 }}
            className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg"
          >
            ➕
          </motion.div>
          <span className="mt-1">Create</span>
        </motion.button>

        {/* PROFILE */}
        <NavLink to="/profile">
          {({ isActive }) => (
            <motion.div
              whileTap={{ scale: 0.85 }}
              animate={{
                y: isActive ? -6 : 0,
                color: isActive ? "#6366f1" : "#6b7280",
              }}
              className={baseClass}
            >
              <span className="text-lg">👤</span>
              <span>Profile</span>
              {isActive && (
                <motion.div
                  layoutId="tab-indicator"
                  className="w-1 h-1 rounded-full bg-indigo-500 mt-1"
                />
              )}
            </motion.div>
          )}
        </NavLink>

      </div>
    </div>
  );
}
