# Orbis — Filtering Algorithm

## Overview

The filtering algorithm is the core of Orbis. It takes what the user tells us and narrows down a curated destination database step by step, then picks one result randomly from the matched pool. The randomness only happens inside options that already fit the user — so every spin feels surprising but is never wrong.

---

## Inputs

| Parameter | Type | Example |
|---|---|---|
| `budget` | Number | `20000` (INR) |
| `travelStyle` | String | `"adventure"` / `"relaxation"` / `"culture"` / `"nature"` |
| `duration` | Number | `4` (days) |
| `month` | String | `"December"` |
| `originCity` | String | `"Delhi"` |

---

## Filter Steps

**Step 1 — Budget**
Removes destinations where estimated total cost (flights + stay from origin city) exceeds the user's budget. Cost estimates are stored per origin city in the database and updated periodically.

**Step 2 — Travel Style**
Keeps only destinations tagged with the user's chosen style. Each destination can have multiple style tags.

Styles:
- `adventure` — trekking, hiking, water sports, camping
- `relaxation` — beaches, hill stations, spas, slow pace
- `culture` — heritage sites, museums, festivals, architecture
- `nature` — national parks, forests, wildlife, lakes
- `nightlife` — cities with active evening scenes
- `slow_travel` — low crowd density, cafe culture, unhurried

**Step 3 — Season**
Keeps only destinations where the travel month falls in their recommended season. Removes off-season, monsoon-heavy, or extreme weather destinations.

**Step 4 — Duration**
Keeps only destinations suited to the trip length. A 2-day trip won't match a destination that needs 5+ days to experience properly.

**Step 5 — Safety**
Removes destinations with active government travel advisories. Runs at query time, not cached.

**Step 6 — Randomise**
Picks one destination at random from the shortlisted pool. Weighted to avoid surfacing the same destination repeatedly to the same user.

---

## Output

```json
{
  "destination": "Coorg, Karnataka",
  "estimatedCost": {
    "flights": 8000,
    "accommodation": 6000,
    "food": 3000,
    "activities": 2000,
    "total": 19000
  },
  "travelStyle": ["nature", "relaxation"],
  "bestMonths": ["October", "November", "December", "January"],
  "recommendedDuration": "3-5 days",
  "highlights": ["Coffee plantations", "Abbey Falls", "Raja's Seat"]
}
```

---

## Destination Schema

```json
{
  "id": "coorg_karnataka",
  "name": "Coorg",
  "state": "Karnataka",
  "country": "India",
  "budgetRanges": {
    "Delhi": { "low": 15000, "medium": 25000, "high": 50000 },
    "Mumbai": { "low": 12000, "medium": 22000, "high": 45000 },
    "Bangalore": { "low": 8000, "medium": 15000, "high": 30000 }
  },
  "travelStyles": ["nature", "relaxation", "adventure"],
  "bestSeasons": ["October", "November", "December", "January", "February"],
  "minDuration": 3,
  "maxDuration": 7,
  "safetyRating": "safe",
  "visaRequired": false,
  "highlights": ["Coffee plantations", "Abbey Falls", "Raja's Seat"],
  "crowdLevel": "moderate",
  "ecoScore": 78
}
```

---

## Edge Cases

| Situation | What happens |
|---|---|
| No destinations match all filters | Duration filter relaxed first, then style |
| User already visited the destination | Deprioritised in randomisation, not removed |
| Same destination trending for all users | Weighted down to distribute recommendations |
| Safety advisory added mid-session | Removed at query time, never cached |

---

Orbis — Team Synk, AM Hacks
