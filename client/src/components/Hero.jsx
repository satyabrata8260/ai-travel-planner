import Lottie from "lottie-react";
import travelAnimation from "../assets/travel.json";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-indigo-900 to-black text-white overflow-hidden">
      {/* 🔥 FIX: w-full + mx-auto added, max-width applied correctly */}
      <div className="w-full max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">

        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="perspective-[1200px]"
        >
          <motion.h1
            whileHover={{ rotateX: 6, rotateY: -6 }}
            transition={{ type: "spring", stiffness: 120 }}
            className="text-4xl md:text-6xl font-bold mb-6 transform-style-preserve-3d"
          >
            Plan Smarter. Travel Better.
          </motion.h1>

          <p className="text-lg md:text-2xl mb-10 text-gray-300">
            AI-powered itineraries, smart expense splitting, and stress-free
            trip planning.
          </p>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/create-trip")}
            className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-lg font-semibold transition shadow-lg hover:shadow-2xl"
          >
            Create Your Trip ✈️
          </motion.button>
        </motion.div>

        {/* ANIMATION */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
          className="w-full max-w-md mx-auto"
        >
          <Lottie animationData={travelAnimation} loop />
        </motion.div>

      </div>
    </section>
  );
}
