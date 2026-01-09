import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MobileTabBar from "../components/MobileTabBar";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* ✅ FIX: full-width + mobile-safe wrapper */}
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full min-h-screen overflow-x-hidden"
      >
        <Hero />
      </motion.main>

      <MobileTabBar />
    </>
  );
}
