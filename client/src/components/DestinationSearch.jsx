import { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

export default function DestinationSearch({ onSelect }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (value) => {
    setQuery(value);

    if (value.length < 2) {
      setResults([]);
      return;
    }

    try {
      const res = await axios.get(
        "https://api.geoapify.com/v1/geocode/autocomplete",
        {
          params: {
            text: value,
            apiKey: import.meta.env.VITE_GEOAPIFY_KEY,
            limit: 5,
          },
        }
      );

      setResults(res.data.features);
    } catch (error) {
      console.error("Geoapify error", error);
    }
  };

  const handleSelect = (place) => {
    const selectedPlace = {
      name: place.properties.formatted,
      lat: place.properties.lat,
      lon: place.properties.lon,
    };

    setQuery(selectedPlace.name);
    setResults([]);
    onSelect(selectedPlace);
  };

  return (
    <div className="relative w-full max-w-xl perspective-[1200px]">
      <motion.input
        whileFocus={{ scale: 1.02 }}
        type="text"
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Search destination (Goa, Bhubaneswar, temples...)"
        className="
          w-full p-4 border rounded-xl outline-none shadow
          bg-white dark:bg-slate-900
          text-black dark:text-white
          placeholder-gray-500 dark:placeholder-gray-400
          focus:ring-2 focus:ring-indigo-400
          transition transform-style-preserve-3d
        "
      />

      <AnimatePresence>
        {results.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="
              absolute z-10 w-full mt-2 rounded-xl overflow-hidden shadow-2xl
              bg-white dark:bg-slate-900
              text-black dark:text-white
              border dark:border-white/10
            "
          >
            {results.map((place, index) => (
              <motion.li
                key={index}
                whileHover={{ scale: 1.03, x: 4 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="
                  p-3 cursor-pointer
                  hover:bg-gray-200 dark:hover:bg-white/10
                  transition
                "
                onClick={() => handleSelect(place)}
              >
                {place.properties.formatted}
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
