<p align="center">
  <img src="client/src/assets/orbis_logo.png" alt="Orbis Logo" width="300"/>
</p>

# Orbis — Let the World Surprise You

A spontaneous travel ecosystem that kills decision paralysis and makes planning feel like the first part of the adventure.

---

## Figma Prototype

[View Prototype](https://www.figma.com/proto/3SZQwfUoHbhAi3IYt9B37t/Orbis?node-id=0-1&t=DZtYgkwjMUvS9tED-1)

---

## Team Synk — AM Hacks

| Name | Role |
|---|---|
| Vania Mangla | Team Lead & Product |
| Ridima Agarwal | Research & UX |
| Anisa Gupta | Tech & Development |

---

## What is Orbis?

Travel planning is broken. You open five tabs, download three apps, end up in a group chat where nobody agrees — and two hours later you've made zero decisions and you're exhausted.

71% of travellers find planning stressful. 58% are overwhelmed by having too many options. 37% have actually cancelled trips because of it.

Orbis fixes this. You tell us your budget and your vibe. We handle everything else — destination, itinerary, where to eat.

---

## Features

**Mystery Wheel**
Spin the wheel. Land on a destination that's already been matched to your budget, travel style, season, and trip length. Feels random. Is actually personalised.

**Customize Your Itinerary**
Pick your filters — travel style, duration, budget, experience type. Orbis builds a full day-by-day plan around them.

**Optimize Your Itinerary**
Already have a rough plan? Upload it. Orbis restructures it — better routing, less backtracking, smarter timing.

**Mystery Destination**
No idea where to go? Put in your preferences and Orbis suggests somewhere that genuinely fits you. Not random, just unexpected.

**Mystery Cafe Wheel**
Can't decide where to eat at your destination? Spin again. Local spots, no tourist traps.

---

## Tech Stack

```
Frontend    →   React.js
Backend     →   Node.js + Express
Database    →   MongoDB
APIs        →   Google Maps Platform
Design      →   Figma
```

---

## Project Structure

```
orbis/
├── client/
│   └── src/
│       ├── components/
│       │   ├── MysteryWheel.jsx
│       │   ├── ItineraryCard.jsx
│       │   ├── FilterPanel.jsx
│       │   └── CafeWheel.jsx
│       └── pages/
│           ├── Home.jsx
│           ├── Customize.jsx
│           ├── Optimize.jsx
│           └── Results.jsx
│
├── server/
│   ├── controllers/
│   │   ├── destinationController.js
│   │   └── itineraryController.js
│   ├── models/
│   │   └── Destination.js
│   └── routes/
│       ├── destinations.js
│       └── itinerary.js
│
├── docs/
│   └── algorithm.md
│
├── .env.example
├── package.json
└── README.md
```

---

## How the Algorithm Works

```
User inputs: Budget + Vibe + Duration + Month + Origin City
        ↓
Step 1 — Budget filter (flight + stay estimate from origin city)
        ↓
Step 2 — Travel style filter (adventure / relaxation / culture etc.)
        ↓
Step 3 — Season filter (only destinations good for that month)
        ↓
Step 4 — Duration filter (destination suits trip length)
        ↓
Step 5 — Safety filter (removes flagged destinations)
        ↓
Step 6 — Randomise within the matched pool
        ↓
One destination returned
```

The wheel only ever lands inside a personalised pool — so it feels spontaneous but its never wrong for you.

---

## API Endpoints

| Method | Endpoint | What it does |
|---|---|---|
| POST | `/api/destinations/spin` | Runs filter algorithm, returns one destination |
| POST | `/api/destinations/mystery` | Returns mystery destination from preferences |
| POST | `/api/itinerary/generate` | Builds day-by-day itinerary |
| POST | `/api/itinerary/optimize` | Restructures an uploaded itinerary |
| GET | `/api/cafes/spin` | Returns a local cafe pick |

---

## The Problem in Numbers

| Stat | Source |
|---|---|
| 71% of travellers find planning stressful | Civic Sense, 2025 |
| 58% overwhelmed by choices alone | Navan Survey, 2025 |
| 37% cancelled trips due to planning stress | American Express Travel Survey |
| 5+ hours spent researching before booking | IPX1031 Travel Survey, Jan 2025 |

---

## Future Scope

- Smart packing assistant
- Weather intelligence in itinerary
- Historical and cultural deep-dive per destination
- Local souvenir and shopping recommendations
- Real-time budget tracking
- Eco score for sustainable travel

---

## Business Model

| Stream | How it works |
|---|---|
| Freemium | Core free, premium unlocks advanced filters and multi-city planning |
| Affiliate | Commission on bookings made through the platform |
| Partnerships | Tourism boards and travel brands in recommendations |

---

## Roadmap

- [x] Market research and problem validation
- [x] UI/UX design
- [x] Figma prototype
- [ ] Destination database (100+ destinations)
- [ ] Filtering algorithm — backend
- [ ] Mystery Wheel — frontend
- [ ] Google Maps API integration
- [ ] Itinerary generator
- [ ] Beta and user testing

---

## Current Stage

TRL 2 — Figma prototype done. Backend architecture designed. Development in progress.

---

Made by Team Synk at AM Hacks
