const express = require("express");
const router = express.Router();
const {
  generateItinerary,
  optimizeItinerary,
} = require("../controllers/itineraryController");

// POST /api/itinerary/generate   — Generate itinerary for a destination
// POST /api/itinerary/optimize   — Optimize an uploaded itinerary

router.post("/generate", generateItinerary);
router.post("/optimize", optimizeItinerary);

module.exports = router;
