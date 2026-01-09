import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import MobileTabBar from "../components/MobileTabBar";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [tripCount, setTripCount] = useState(0);
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    if (!user?.id) return;

    axios
      .get(`http://localhost:5000/api/trips/user/${user.id}`)
      .then((res) => setTripCount(res.data.length))
      .catch(() => setTripCount(0));
  }, []);

  /* 🔢 ANIMATED COUNTER */
  useEffect(() => {
    let start = 0;
    if (tripCount === 0) return setDisplayCount(0);

    const interval = setInterval(() => {
      start += 1;
      setDisplayCount(start);
      if (start >= tripCount) clearInterval(interval);
    }, 120);

    return () => clearInterval(interval);
  }, [tripCount]);

  return (
    <>
      <Navbar />
      <MobileTabBar />

      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-slate-950 dark:via-slate-900 dark:to-black flex items-center justify-center px-6">
        <div className="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-10 w-full max-w-md text-center overflow-hidden">

          {/* AVATAR */}
          <div className="relative mx-auto w-32 h-32 mb-6">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 blur-lg opacity-40 animate-pulse"></div>
            <div className="relative w-32 h-32 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-700 flex items-center justify-center text-6xl text-white animate-float shadow-xl">
              🧑‍✈️
            </div>
          </div>

          {/* NAME */}
          <h1 className="text-3xl font-bold mb-1 text-slate-900 dark:text-white capitalize">
            {user?.name}
          </h1>

          <p className="text-gray-500 dark:text-gray-300 mb-6">
            ✈️ Explorer | Dreamer | Planner
          </p>

          {/* INFO */}
          <div className="space-y-4 text-left">
            <div className="bg-indigo-50 dark:bg-slate-800 rounded-xl p-4">
              <p className="text-sm text-gray-500 dark:text-gray-300">
                📧 Email
              </p>
              <p className="font-semibold text-gray-800 dark:text-white">
                {user?.email}
              </p>
            </div>

            {/* 🔥 GLOWING + ANIMATED TRIPS */}
            <div className="relative rounded-xl p-4 bg-purple-50 dark:bg-slate-800 glow-card">
              <p className="text-sm text-gray-500 dark:text-gray-300">
                🧳 Total Trips
              </p>
              <p className="text-4xl font-extrabold text-purple-700 dark:text-indigo-400 tracking-wide">
                {displayCount}
              </p>
            </div>
          </div>

          {/* QUOTE */}
          <p className="mt-6 text-sm italic text-gray-400 dark:text-gray-400">
            “Travel is the only thing you buy that makes you richer.”
          </p>

          {/* DECOR */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-indigo-400 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-400 rounded-full blur-3xl opacity-30"></div>
        </div>
      </div>

      {/* 🔥 FLOAT + GLOW */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-12px); }
            100% { transform: translateY(0px); }
          }

          .animate-float {
            animation: float 4s ease-in-out infinite;
          }

          .glow-card {
            box-shadow: 0 0 0 rgba(99,102,241,0.0);
            animation: glow 3s ease-in-out infinite;
          }

          @keyframes glow {
            0% {
              box-shadow: 0 0 10px rgba(99,102,241,0.2);
            }
            50% {
              box-shadow: 0 0 25px rgba(99,102,241,0.45);
            }
            100% {
              box-shadow: 0 0 10px rgba(99,102,241,0.2);
            }
          }
        `}
      </style>
    </>
  );
}
