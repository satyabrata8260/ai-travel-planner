import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import DestinationSearch from "../components/DestinationSearch";
import { motion } from "framer-motion";
import MobileTabBar from "../components/MobileTabBar";

export default function CreateTrip() {
  const navigate = useNavigate();

  const [destination, setDestination] = useState(null);
  const [days, setDays] = useState("");
  const [tripType, setTripType] = useState("");

  const handleNext = () => {
    if (!destination || !days || !tripType) {
      alert("Please fill all fields");
      return;
    }

    const tripData = {
      destination: destination.name,
      lat: destination.lat,
      lon: destination.lon,
      days,
      tripType,
    };

    localStorage.setItem("tripDraft", JSON.stringify(tripData));

    if (tripType === "ai") {
      navigate("/ai-trip");
    } else {
      navigate("/custom-trip", { state: {} });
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
        className="p-10 max-w-4xl mx-auto"
      >
        <h1 className="text-3xl font-bold mb-8">
          Create a New Trip 🌍
        </h1>

        <motion.div whileHover={{ scale: 1.01 }} className="mb-8">
          <label className="block mb-2 font-semibold">
            Destination
          </label>

          <DestinationSearch onSelect={setDestination} />

          {destination && (
            <p className="mt-2 text-green-600">
              Selected: {destination.name}
            </p>
          )}
        </motion.div>

        <motion.div whileHover={{ scale: 1.01 }} className="mb-8">
          <label className="block mb-2 font-semibold">
            Number of Days
          </label>
          <input
            type="number"
            min="1"
            placeholder="e.g. 5"
            value={days}
            onChange={(e) => setDays(e.target.value)}
            className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-indigo-400 transition"
          />
        </motion.div>

        <div className="mb-10">
          <label className="block mb-4 font-semibold">
            Trip Type
          </label>

          <div className="flex gap-6 perspective-[1200px]">
            <motion.button
              whileHover={{ rotateX: 4, rotateY: -4, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 120 }}
              onClick={() => setTripType("ai")}
              className={`p-4 rounded-xl border w-1/2 transform-style-preserve-3d ${
                tripType === "ai"
                  ? "border-indigo-600 bg-indigo-100 shadow-lg"
                  : "hover:shadow"
              }`}
            >
              🤖 AI Generated Trip
            </motion.button>

            <motion.button
              whileHover={{ rotateX: 4, rotateY: 4, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 120 }}
              onClick={() => setTripType("custom")}
              className={`p-4 rounded-xl border w-1/2 transform-style-preserve-3d ${
                tripType === "custom"
                  ? "border-indigo-600 bg-indigo-100 shadow-lg"
                  : "hover:shadow"
              }`}
            >
              ✍️ Custom Trip
            </motion.button>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleNext}
          className="px-10 py-4 bg-indigo-600 text-white rounded-xl text-lg shadow-lg"
        >
          Next →
        </motion.button>
      </motion.div>
    </>
  );
}
