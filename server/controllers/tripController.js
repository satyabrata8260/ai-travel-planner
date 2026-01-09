const Trip = require("../models/Trip");

/* SAVE TRIP (CREATE OR UPDATE) */
exports.saveTrip = async (req, res) => {
  try {
    const { tripId } = req.body;

    // =========================
    // ✏️ EDIT MODE (UPDATE)
    // =========================
    if (tripId) {
      const existingTrip = await Trip.findById(tripId);

      if (!existingTrip) {
        return res.status(404).json({ message: "Trip not found" });
      }

      // ✅ Update ONLY editable fields
      existingTrip.itinerary = req.body.itinerary;
      existingTrip.days = req.body.days;

      await existingTrip.save();
      return res.status(200).json(existingTrip);
    }

    // =========================
    // ➕ CREATE MODE
    // =========================
    const trip = await Trip.create({
      userId: req.body.userId,
      destination: req.body.destination,
      days: req.body.days,
      type: req.body.type,
      itinerary: req.body.itinerary,
      participants: req.body.participants || [],
      expenses: req.body.expenses || [],
    });

    res.status(201).json(trip);

  } catch (error) {
    console.error("Save trip error:", error);
    res.status(500).json({ message: "Save failed" });
  }
};

/* GET TRIPS BY USER */
exports.getTripsByUser = async (req, res) => {
  try {
    const trips = await Trip.find({ userId: req.params.userId });
    res.json(trips);
  } catch (error) {
    res.status(500).json({ message: "Fetch failed" });
  }
};

/* GET SINGLE TRIP */
exports.getTripById = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.tripId);
    res.json(trip);
  } catch (error) {
    res.status(500).json({ message: "Trip not found" });
  }
};

/* UPDATE EXPENSES */
exports.updateExpenses = async (req, res) => {
  try {
    const { participants, expenses } = req.body;

    const trip = await Trip.findByIdAndUpdate(
      req.params.tripId,
      { participants, expenses },
      { new: true }
    );

    res.json(trip);
  } catch (error) {
    res.status(500).json({ message: "Update failed" });
  }
};

/* DELETE TRIP */
exports.deleteTrip = async (req, res) => {
  try {
    await Trip.findByIdAndDelete(req.params.tripId);
    res.json({ message: "Trip deleted" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
};
