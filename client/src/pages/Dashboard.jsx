import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import MobileTabBar from "../components/MobileTabBar";
import { notify, confirmAction } from "../utils/notify";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTrips = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:5000/api/trips/user/${user.id}`
      );
      setTrips(res.data);
    } catch {
      notify.error("Failed to fetch trips");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, []);

  const handleDelete = async (tripId) => {
    const ok = await confirmAction("Delete this trip?");
    if (!ok) return;

    try {
      await axios.delete(`http://localhost:5000/api/trips/${tripId}`);
      notify.success("Trip deleted successfully");
      fetchTrips();
    } catch {
      notify.error("Failed to delete trip");
    }
  };

  const stats = useMemo(() => {
    const total = trips.length;
    const ai = trips.filter((t) => t.type === "ai").length;
    const custom = trips.filter((t) => t.type === "custom").length;
    return { total, ai, custom };
  }, [trips]);

  const useCounter = (value) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      let current = 0;
      if (value === 0) {
        setCount(0);
        return;
      }
      const step = Math.ceil(value / 20);
      const interval = setInterval(() => {
        current += step;
        if (current >= value) {
          setCount(value);
          clearInterval(interval);
        } else {
          setCount(current);
        }
      }, 40);

      return () => clearInterval(interval);
    }, [value]);

    return count;
  };

  const totalCount = useCounter(stats.total);
  const aiCount = useCounter(stats.ai);
  const customCount = useCounter(stats.custom);

  const aiPercent =
    stats.total === 0 ? 0 : Math.round((stats.ai / stats.total) * 100);
  const customPercent =
    stats.total === 0 ? 0 : Math.round((stats.custom / stats.total) * 100);

  return (
    <>
      <Navbar />
      <MobileTabBar />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="p-10 pb-36 md:pb-10 max-w-6xl mx-auto"
      >
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Your Trips 📊</h1>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/create-trip")}
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-700"
          >
            + Create Trip
          </motion.button>
        </div>

        {!loading && trips.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-20 flex flex-col items-center text-center"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-7xl mb-6"
            >
              🧭
            </motion.div>

            <h2 className="text-2xl font-bold mb-2">No trips yet</h2>

            <p className="text-gray-500 mb-6 max-w-md">
              Plan your first adventure and let AI or your own ideas create the
              perfect journey ✨
            </p>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/create-trip")}
              className="px-10 py-4 bg-indigo-600 text-white rounded-xl text-lg shadow-glow-indigo"
            >
              Create Your First Trip 🚀
            </motion.button>
          </motion.div>
        )}

        {!loading && trips.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="rounded-2xl p-5 bg-white dark:bg-slate-900 shadow-xl">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Total Trips
                </p>
                <p className="text-4xl font-extrabold text-slate-900 dark:text-white">
                  {totalCount}
                </p>
              </div>

              <div className="rounded-2xl p-5 bg-indigo-50 dark:bg-slate-900 shadow-xl">
                <p className="text-sm text-indigo-600 dark:text-indigo-400">
                  🤖 AI Trips
                </p>
                <p className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
                  {aiCount}
                </p>
              </div>

              <div className="rounded-2xl p-5 bg-green-50 dark:bg-slate-900 shadow-xl">
                <p className="text-sm text-green-600 dark:text-green-400">
                  ✍️ Custom Trips
                </p>
                <p className="text-4xl font-extrabold text-green-600 dark:text-green-400">
                  {customCount}
                </p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-10 p-6 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 shadow-2xl text-white"
            >
              <p className="font-semibold mb-4">
                🤖 AI vs ✍️ Custom Usage
              </p>

              <div className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                  <span>AI Trips</span>
                  <span>{aiPercent}%</span>
                </div>
                <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${aiPercent}%` }}
                    transition={{ duration: 0.8 }}
                    className="h-full bg-indigo-300 rounded-full shadow-glow-indigo"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Custom Trips</span>
                  <span>{customPercent}%</span>
                </div>
                <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${customPercent}%` }}
                    transition={{ duration: 0.8 }}
                    className="h-full bg-green-300 rounded-full shadow-glow-green"
                  />
                </div>
              </div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 perspective-[1200px]">
              {trips.map((trip, index) => (
                <motion.div
                  key={trip._id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  whileHover={{ rotateX: 6, rotateY: -6, scale: 1.03 }}
                  className="p-6 border rounded-2xl bg-white dark:bg-slate-900 shadow-xl"
                >
                  <div className="flex justify-between items-center mb-2">
                    <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                      {trip.destination}
                    </h2>

                    {trip.type === "ai" ? (
                      <span className="badge-ai">🤖 AI Trip</span>
                    ) : (
                      <span className="badge-custom">✍️ Custom Trip</span>
                    )}
                  </div>

                  <p className="text-gray-600 dark:text-gray-400">
                    {trip.days} days
                  </p>

                  <div className="flex flex-wrap gap-3 mt-4">
                    <button
                      onClick={() =>
                        navigate("/ai-trip", { state: { trip } })
                      }
                      className="px-4 py-2 bg-indigo-600 text-white rounded"
                    >
                      View
                    </button>

                    {trip.type === "custom" && (
                      <button
                        onClick={() =>
                          navigate("/custom-trip", { state: { trip } })
                        }
                        className="px-4 py-2 bg-yellow-500 text-white rounded shadow-glow-yellow"
                      >
                        Edit ✍️
                      </button>
                    )}

                    <button
                      onClick={() =>
                        navigate(`/expenses/${trip._id}`)
                      }
                      className="px-4 py-2 bg-green-600 text-white rounded"
                    >
                      Expenses
                    </button>

                    <button
                      onClick={() => handleDelete(trip._id)}
                      className="px-4 py-2 bg-red-500 text-white rounded"
                    >
                      Delete
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </motion.div>

      <style>
        {`
          .badge-ai {
            padding: 4px 12px;
            font-size: 0.75rem;
            border-radius: 999px;
            background: rgba(99,102,241,0.15);
            color: #6366f1;
            font-weight: 600;
          }
          .badge-custom {
            padding: 4px 12px;
            font-size: 0.75rem;
            border-radius: 999px;
            background: rgba(34,197,94,0.15);
            color: #22c55e;
            font-weight: 600;
          }
          .shadow-glow-indigo {
            box-shadow: 0 0 18px rgba(99,102,241,0.9);
          }
          .shadow-glow-green {
            box-shadow: 0 0 18px rgba(34,197,94,0.9);
          }
          .shadow-glow-yellow {
            box-shadow: 0 0 18px rgba(234,179,8,0.9);
          }
        `}
      </style>
    </>
  );
}
