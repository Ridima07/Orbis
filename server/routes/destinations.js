const express = require("express");
const router = express.Router();
const {
  spinWheel,
  getMysteryDestination,
} = require("../controllers/destinationController");

// POST /api/destinations/spin      — Mystery Wheel
// POST /api/destinations/mystery   — Mystery Destination

router.post("/spin", spinWheel);
router.post("/mystery", getMysteryDestination);

module.exports = router;
