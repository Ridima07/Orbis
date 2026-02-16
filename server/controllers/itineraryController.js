const { Client } = require("@googlemaps/google-maps-services-js");
const client = new Client({});

// @desc    Generate a day-by-day itinerary for a destination
// @route   POST /api/itinerary/generate
const generateItinerary = async (req, res) => {
  try {
    const { destination, duration, travelStyle, budget } = req.body;

    // Fetch nearby attractions from Google Maps
    const attractionsResponse = await client.placesNearby({
      params: {
        location: destination.coordinates,
        radius: 20000,
        type: "tourist_attraction",
        key: process.env.GOOGLE_MAPS_API_KEY,
      },
    });

    const attractions = attractionsResponse.data.results
      .filter((place) => place.rating >= 4.0)
      .slice(0, duration * 3); // ~3 attractions per day

    // Build day-by-day itinerary
    const itinerary = [];
    for (let day = 1; day <= duration; day++) {
      const dayAttractions = attractions.slice((day - 1) * 3, day * 3);
      itinerary.push({
        day,
        title: `Day ${day}`,
        activities: dayAttractions.map((place) => ({
          name: place.name,
          rating: place.rating,
          address: place.vicinity,
          type: place.types[0],
        })),
      });
    }

    res.status(200).json({ success: true, data: itinerary });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Optimize an uploaded itinerary
// @route   POST /api/itinerary/optimize
const optimizeItinerary = async (req, res) => {
  try {
    const { itinerary } = req.body;

    // Sort each day's activities by proximity to reduce travel time
    const optimized = itinerary.map((day) => ({
      ...day,
      activities: day.activities.sort((a, b) => {
        // Sort by geographic proximity (simplified)
        return a.location?.lat - b.location?.lat;
      }),
    }));

    res.status(200).json({ success: true, data: optimized });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { generateItinerary, optimizeItinerary };
