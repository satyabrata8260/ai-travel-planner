const axios = require("axios");
const OpenAI = require("openai");

const GEOAPIFY_KEY = process.env.GEOAPIFY_API_KEY;
const OPENAI_KEY = process.env.OPENAI_API_KEY;

// Initialize OpenAI (cheap + safe)
const openai = new OpenAI({
  apiKey: OPENAI_KEY,
});

exports.generateTrip = async (req, res) => {
  try {
    const { destination, lat, lon, days } = req.body;

    if (!destination || !lat || !lon || !days) {
      return res.status(400).json({ message: "Missing data" });
    }

    /* =========================
       1️⃣ FETCH REAL PLACES
    ========================== */
    const placesRes = await axios.get(
      "https://api.geoapify.com/v2/places",
      {
        params: {
          categories:
            "tourism.sights,heritage,entertainment,leisure,place_of_worship,natural,catering.restaurant,accommodation.hotel",
          filter: `circle:${lon},${lat},30000`,
          limit: 60,
          apiKey: GEOAPIFY_KEY,
        },
      }
    );

    const sights = [];
    const foods = [];
    const hotels = [];

    for (const p of placesRes.data.features) {
      const name = p.properties.name;
      const cats = p.properties.categories?.join(",") || "";
      if (!name) continue;

      if (
        cats.includes("tourism") ||
        cats.includes("heritage") ||
        cats.includes("natural") ||
        cats.includes("place_of_worship")
      ) {
        sights.push(name);
      } else if (cats.includes("catering")) {
        foods.push(name);
      } else if (cats.includes("accommodation")) {
        hotels.push(name);
      }
    }

    /* =========================
       2️⃣ SAFE FALLBACK DATA
    ========================== */
    const finalSights =
      sights.length > 0
        ? sights.slice(0, 20)
        : [
            `Explore local attractions of ${destination}`,
            `Cultural landmarks of ${destination}`,
            `Local markets and streets`,
            `Nature spots around ${destination}`,
          ];

    const finalFoods =
      foods.length > 0
        ? foods.slice(0, 10)
        : [`Famous local food of ${destination}`];

    const finalHotels =
      hotels.length > 0
        ? hotels.slice(0, 5)
        : [`Hotel in central area of ${destination}`];

    /* =========================
       3️⃣ OPENAI (ONE CALL ONLY)
    ========================== */
    let aiItinerary = null;

    if (OPENAI_KEY) {
      try {
        const prompt = `
You are a professional travel planner.

Destination: ${destination}
Number of days: ${days}

Available places:
SIGHTS: ${finalSights.join(", ")}
FOOD: ${finalFoods.join(", ")}
HOTELS: ${finalHotels.join(", ")}

Rules:
- Each day must be DIFFERENT
- No repetition across days
- Adapt plan to destination type (temple city, metro, beach, hill station)
- Use realistic activities
- Keep it concise

Return ONLY valid JSON array in this format:
[
  {
    "day": 1,
    "theme": "",
    "morning": "",
    "afternoon": "",
    "evening": "",
    "food": "",
    "hotel": ""
  }
]
`;

        const completion = await openai.chat.completions.create({
          model: "gpt-4o-mini", // 💰 cheapest good model
          messages: [{ role: "user", content: prompt }],
          temperature: 0.7,
          max_tokens: 1200,
        });

        aiItinerary = JSON.parse(
          completion.choices[0].message.content
        );
      } catch (aiErr) {
        console.error("OpenAI failed, using fallback");
      }
    }

    /* =========================
       4️⃣ FINAL RESPONSE
    ========================== */
    if (aiItinerary && Array.isArray(aiItinerary)) {
      return res.json({ itinerary: aiItinerary });
    }

    /* =========================
       5️⃣ NON-AI FALLBACK (SAFE)
    ========================== */
    const itinerary = [];

    for (let d = 1; d <= days; d++) {
      itinerary.push({
        day: d,
        theme:
          d === 1
            ? "City Highlights"
            : d === 2
            ? "Culture & Heritage"
            : d === 3
            ? "Nature & Leisure"
            : d === 4
            ? "Local Life & Markets"
            : "Explore & Relax",
        morning: finalSights[(d * 2) % finalSights.length],
        afternoon: finalSights[(d * 2 + 1) % finalSights.length],
        evening: finalSights[(d * 2 + 2) % finalSights.length],
        food: finalFoods[(d - 1) % finalFoods.length],
        hotel: finalHotels[0],
      });
    }

    res.json({ itinerary });
  } catch (err) {
    console.error("Trip generation failed:", err.message);

    /* 🚨 FINAL SAFETY NET */
    const fallback = Array.from(
      { length: Number(req.body.days || 3) },
      (_, i) => ({
        day: i + 1,
        theme: "General Exploration",
        morning: `Explore ${req.body.destination}`,
        afternoon: `Local sightseeing`,
        evening: `Relax and enjoy local vibes`,
        food: `Local food experience`,
        hotel: `Comfortable stay in city center`,
      })
    );

    res.json({ itinerary: fallback });
  }
};
