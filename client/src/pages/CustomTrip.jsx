import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import MobileTabBar from "../components/MobileTabBar";
import { notify } from "../utils/notify";
import { useLocation, useNavigate } from "react-router-dom";

export default function CustomTrip() {
  const location = useLocation();
  const navigate = useNavigate();
  const existingTrip = location.state?.trip || null;

  const tripDraft = existingTrip
    ? existingTrip
    : JSON.parse(localStorage.getItem("tripDraft"));

  const user = JSON.parse(localStorage.getItem("user"));
  const totalDays = Number(tripDraft?.days || 1);

  const [plans, setPlans] = useState(
    existingTrip
      ? existingTrip.itinerary
      : Array.from({ length: totalDays }, (_, i) => ({
          day: i + 1,
          morning: "",
          afternoon: "",
          evening: "",
          food: "",
          hotel: "",
        }))
  );

  const [editingDay, setEditingDay] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleChange = (index, field, value) => {
    const updated = [...plans];
    updated[index][field] = value;
    setPlans(updated);
  };

  const saveTrip = async () => {
    try {
      setSaving(true);

      await axios.post("http://localhost:5000/api/trips/save", {
        tripId: existingTrip ? existingTrip._id : null,
        userId: user.id,
        destination: tripDraft.destination,
        days: totalDays,
        type: "custom",
        itinerary: plans,
        participants: existingTrip?.participants || [],
        expenses: existingTrip?.expenses || [],
      });

      notify.success(
        existingTrip
          ? "Custom trip updated successfully ✅"
          : "Custom trip saved successfully ✅"
      );

      setEditingDay(null);
    } catch {
      notify.error("Failed to save custom trip");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Navbar />
      <MobileTabBar />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="p-6 max-w-5xl mx-auto pb-32"
      >
        {/* 🔙 BACK BUTTON */}
        <button
          onClick={() => navigate("/dashboard")}
          className="mb-4 text-sm px-4 py-2 rounded-lg bg-slate-800 text-white hover:bg-slate-700"
        >
          ← Back to Dashboard
        </button>

        <h1 className="text-3xl font-bold mb-2">
          Custom Trip Planner ✍️
        </h1>

        <p className="mb-6 text-gray-500">
          {tripDraft?.destination} • {tripDraft?.days} days
        </p>

        {plans.map((dayPlan, index) => {
          const isEditing = editingDay === index;

          return (
            <motion.div
              key={index}
              className="mb-6 p-5 border border-slate-700 rounded-2xl bg-slate-900 text-white shadow-xl"
            >
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-lg font-semibold">
                  Day {dayPlan.day}
                </h2>

                {!isEditing ? (
                  <button
                    onClick={() => setEditingDay(index)}
                    className="px-3 py-1 text-sm bg-yellow-600 text-white rounded"
                  >
                    ✏️ Edit
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingDay(null)}
                      className="px-3 py-1 text-sm bg-slate-700 text-white rounded"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={saveTrip}
                      className="px-3 py-1 text-sm bg-green-600 text-white rounded"
                    >
                      💾 Save Day
                    </button>
                  </div>
                )}
              </div>

              <div className="grid gap-3">
                {["morning", "afternoon", "evening", "food", "hotel"].map(
                  (field) =>
                    isEditing ? (
                      <input
                        key={field}
                        value={dayPlan[field]}
                        onChange={(e) =>
                          handleChange(index, field, e.target.value)
                        }
                        placeholder={field}
                        className="p-3 rounded bg-slate-800 border border-slate-600 text-white"
                      />
                    ) : (
                      <div
                        key={field}
                        className="p-3 bg-slate-800 rounded text-gray-300"
                      >
                        {dayPlan[field] || (
                          <span className="italic text-gray-500">
                            Tap edit to add plan
                          </span>
                        )}
                      </div>
                    )
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* 📱 STICKY SAVE BAR */}
      <div className="fixed bottom-14 left-0 right-0 z-40 md:hidden bg-slate-900 border-t border-slate-700 px-4 py-3">
        <button
          onClick={saveTrip}
          disabled={saving}
          className="w-full py-3 bg-indigo-600 text-white rounded-xl text-lg"
        >
          {saving ? "Saving..." : "💾 Save Trip"}
        </button>
      </div>
    </>
  );
}
