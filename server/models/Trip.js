const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
  title: String,
  amount: Number,
  category: String,
  paidBy: String,
});

const participantSchema = new mongoose.Schema({
  name: String,
  email: String,
});

const itinerarySchema = new mongoose.Schema({
  day: Number,
  morning: String,
  afternoon: String,
  evening: String,
  food: String,
  hotel: String,
});

const tripSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    destination: String,
    days: Number,
    type: String, // ai or custom
    itinerary: [itinerarySchema],
    participants: [participantSchema],
    expenses: [expenseSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Trip", tripSchema);
