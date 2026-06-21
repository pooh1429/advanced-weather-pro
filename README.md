# Advanced Weather Intel Dashboard 🛰️

A high-performance, type-safe meteorological analytics platform built using Next.js, TypeScript, and Tailwind CSS. The application bypasses heavy charting libraries in favor of native vector mathematics, processes live geocoding streams with smart performance debouncing, and features a rule-based predictive intelligence engine to deliver actionable health and safety recommendations.

▶️ **[Live Production Deployment](https://advanced-weather-pro.vercel.app)**

---

## 🛠️ System Architecture & Data Flow

The platform decouples data ingestion, client state orchestration, and UI rendering layers to achieve maximum efficiency and sub-second load times.

## ✨ Core Engineering Features

### 1. Proactive Predictive Intelligence Matrix (`WeatherInsights.tsx`)

Instead of just presenting raw numbers, the app evaluates current conditions and a 6-hour lookahead window using World Meteorological Organization (WMO) synoptic codes. It dynamically outputs human-readable advice:

- **Active Rain/Drizzle:** Automatically alerts the user and prompts them to carry an umbrella.
- **Precipitation Imminent:** Monitors short-term forecast trends and alerts users to incoming rain before it starts.
- **Extreme Thermal Thresholds:** Triggers specific health advisories when temperatures exceed 35°C or drop below 10°C.

### 2. Native SVG Charting Engine (`HourlyChart.tsx`)

To minimize bundle size and eliminate third-party layout overhead, the 12-hour temperature trend is rendered using hand-mapped native SVG elements.

- Computes exact vector coordinates `(x, y)` relative to variable dynamic temperature ranges.
- Implements smooth responsive pathing commands (`M`, `L`, `Z`) with micro-interaction hover glows.

### 3. Asynchronous Debounced Geocoding Search (`SearchInput.tsx`)

- Integrates the Open-Meteo/Photon geocoding engine to seamlessly convert city queries to global coordinates.
- Utilizes a custom `useDebounce` React hook to stall API requests for 500ms while typing, preventing server spamming and optimizing network overhead.

### 4. Persistent Client Cache (`localStorage`)

- Allows users to bookmark location targets globally using a custom tracking array.
- Hydrates pinned shortcuts immediately upon browser initialization to reduce layout shifts and minimize initial data fetching latency.

---

## 🎛️ Technology Stack

- **Framework:** Next.js 16 (App Router Framework)
- **Language:** TypeScript (Strict Compilation Mode)
- **Styling:** Tailwind CSS (Fluid utility grids & frosted glass backdrop-filters)
- **Deployment:** Vercel Global Edge Network CDN

---
# advanced-weather-pro
