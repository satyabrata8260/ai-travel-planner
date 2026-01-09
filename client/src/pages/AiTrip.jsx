import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
// import MobileTabBar from "../components/MobileTabBar";
import{ notify,confirmAction } from "../utils/notify";

export default function AiTrip() {
  const location = useLocation();
  const existingTrip = location.state?.trip || null;

  const tripDraft = existingTrip
    ? existingTrip
    : JSON.parse(localStorage.getItem("tripDraft"));

  const user = JSON.parse(localStorage.getItem("user"));

  const [loading, setLoading] = useState(!existingTrip);
  const [plan, setPlan] = useState(existingTrip?.itinerary || []);
  const [saved, setSaved] = useState(!!existingTrip);

  useEffect(() => {
    if (existingTrip) return;

    if (!tripDraft?.lat || !tripDraft?.lon) {
      notify.error("Location coordinates missing. Please create trip again.");
      return;
    }

    const generateTrip = async () => {
      try {
        const res = await axios.post(
          "http://localhost:5000/api/ai/generate",
          {
            destination: tripDraft.destination,
            lat: tripDraft.lat,
            lon: tripDraft.lon,
            days: tripDraft.days,
          }
        );
        setPlan(res.data.itinerary);
      } catch (err) {
        notify.error("AI failed to generate trip");
      } finally {
        setLoading(false);
      }
    };

    generateTrip();
  }, []);

  const handleSaveTrip = async () => {
    if (saved) return;

    try {
      await axios.post("http://localhost:5000/api/trips/save", {
        userId: user.id,
        destination: tripDraft.destination,
        lat: tripDraft.lat,
        lon: tripDraft.lon,
        days: Number(tripDraft.days),
        type: "ai",
        itinerary: plan,
        participants: [],
        expenses: [],
      });

      setSaved(true);
      notify.success("Trip saved successfully ✅");
    } catch {
      notify.error("Failed to save trip");
    }
  };

  return (
    <>
      <Navbar />
      {/* <MobileTabBar /> */}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-6 py-10"
      >
        <BackButton label="Back to Dashboard" />

        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold">
            {tripDraft.destination}
          </h1>
          <p className="text-gray-600 mt-2">
            {tripDraft.days}-Day AI Travel Plan
          </p>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="relative border-l-2 border-indigo-200 pl-8 space-y-10">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="relative animate-pulse">
                <div className="absolute -left-[14px] top-2 w-7 h-7 bg-gray-300 rounded-full"></div>

                <div className="bg-white rounded-2xl shadow-md p-6">
                  <div className="h-6 bg-gray-300 rounded w-1/4 mb-4"></div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="h-20 bg-gray-200 rounded-xl"></div>
                    <div className="h-20 bg-gray-200 rounded-xl"></div>
                    <div className="h-20 bg-gray-200 rounded-xl"></div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div className="h-16 bg-gray-200 rounded-xl"></div>
                    <div className="h-16 bg-gray-200 rounded-xl"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ITINERARY */}
        {!loading && (
          <div className="relative border-l-2 border-indigo-200 pl-8 space-y-10 perspective-[1200px]">
            {plan.map((day) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ rotateX: 4, rotateY: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 120 }}
                className="relative transform-style-preserve-3d"
              >
                <div className="absolute -left-[14px] top-2 w-7 h-7 bg-indigo-600 text-white flex items-center justify-center rounded-full font-bold shadow-lg">
                  {day.day}
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h2 className="text-2xl font-semibold mb-4">
                    Day {day.day}
                  </h2>

                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div className="bg-gray-50 rounded-xl p-4">
                      🌅 <b>Morning</b>
                      <p className="mt-1">{day.morning}</p>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-4">
                      ☀️ <b>Afternoon</b>
                      <p className="mt-1">{day.afternoon}</p>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-4">
                      🌇 <b>Evening</b>
                      <p className="mt-1">{day.evening}</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div className="bg-amber-50 rounded-xl p-4">
                      🍽️ <b>Food</b>
                      <p>{day.food}</p>
                    </div>

                    <div className="bg-blue-50 rounded-xl p-4">
                      🏨 <b>Stay</b>
                      <p>{day.hotel}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* SAVE */}
        {!saved && !loading && (
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSaveTrip}
            className="mt-10 px-12 py-4 bg-indigo-600 text-white rounded-xl text-lg shadow-lg"
          >
            Save Trip
          </motion.button>
        )}

        {saved && (
          <p className="mt-8 text-green-600 font-semibold">
            ✅ Trip already saved
          </p>
        )}
      </motion.div>
    </>
  );
}
