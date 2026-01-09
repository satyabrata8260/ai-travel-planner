const express = require("express");
const router = express.Router();

const {
  saveTrip,
  getTripsByUser,
  getTripById,
  updateExpenses,
  deleteTrip,
} = require("../controllers/tripController");

router.post("/save", saveTrip);
router.get("/user/:userId", getTripsByUser);
router.get("/:tripId", getTripById);
router.put("/:tripId/expenses", updateExpenses);
router.delete("/:tripId", deleteTrip);

module.exports = router;
