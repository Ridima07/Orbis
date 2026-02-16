const mongoose = require("mongoose");

const DestinationSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  state: { type: String },
  country: { type: String, default: "India" },

  // Budget ranges per origin city (in INR)
  budgetRanges: {
    type: Map,
    of: {
      low: Number,
      medium: Number,
      high: Number,
    },
  },

  // Filtering parameters
  travelStyles: {
    type: [String],
    enum: ["adventure", "relaxation", "culture", "nature", "nightlife", "slow_travel"],
  },
  bestSeasons: {
    type: [String],
    enum: [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December",
    ],
  },
  minDuration: { type: Number, required: true }, // in days
  maxDuration: { type: Number, required: true },

  // Safety & logistics
  safetyRating: {
    type: String,
    enum: ["safe", "caution", "avoid"],
    default: "safe",
  },
  visaRequired: { type: Boolean, default: false },

  // Content
  highlights: [String],
  description: String,
  coordinates: {
    lat: Number,
    lng: Number,
  },

  // Metadata
  crowdLevel: {
    type: String,
    enum: ["low", "moderate", "high"],
  },
  ecoScore: { type: Number, min: 0, max: 100 },

  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Destination", DestinationSchema);
