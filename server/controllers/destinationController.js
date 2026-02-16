const Destination = require("../models/Destination");

// @desc    Run filtering algorithm and return one destination (Mystery Wheel)
// @route   POST /api/destinations/spin
const spinWheel = async (req, res) => {
  try {
    const { budget, travelStyle, duration, month, originCity } = req.body;

    // Step 1 — Budget filter
    let matches = await Destination.find({
      [`budgetRanges.${originCity}.low`]: { $lte: budget },
    });

    // Step 2 — Travel style filter
    matches = matches.filter((d) => d.travelStyles.includes(travelStyle));

    // Step 3 — Seasonal suitability filter
    matches = matches.filter((d) => d.bestSeasons.includes(month));

    // Step 4 — Duration compatibility filter
    matches = matches.filter(
      (d) => duration >= d.minDuration && duration <= d.maxDuration
    );

    // Step 5 — Safety filter
    matches = matches.filter((d) => d.safetyRating === "safe");

    if (matches.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No destinations found matching your preferences. Try adjusting your filters.",
      });
    }

    // Step 6 — Randomise within matched pool
    const randomIndex = Math.floor(Math.random() * matches.length);
    const destination = matches[randomIndex];

    res.status(200).json({
      success: true,
      data: destination,
      poolSize: matches.length,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Return mystery destination based on preferences (no wheel)
// @route   POST /api/destinations/mystery
const getMysteryDestination = async (req, res) => {
  try {
    const { budget, travelStyle, duration, month, originCity } = req.body;

    // Same filtering logic as spinWheel
    let matches = await Destination.find({
      [`budgetRanges.${originCity}.low`]: { $lte: budget },
      travelStyles: { $in: [travelStyle] },
      bestSeasons: { $in: [month] },
      safetyRating: "safe",
    });

    matches = matches.filter(
      (d) => duration >= d.minDuration && duration <= d.maxDuration
    );

    const destination = matches[Math.floor(Math.random() * matches.length)];

    res.status(200).json({ success: true, data: destination });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { spinWheel, getMysteryDestination };
