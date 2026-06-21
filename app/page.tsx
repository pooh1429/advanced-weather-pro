// app/page.tsx
"use client";

import { useState, useEffect } from "react";
import SearchInput from "../components/SearchInput";
import HourlyChart from "../components/HourlyChart";
import WeatherInsights from "../components/WeatherInsights";
import { getWeatherData } from "../utils/weatherService";
import { WeatherData } from "../types/weather";

interface PinnedLocation {
  name: string;
  lat: number;
  lon: number;
}

export default function HomePage() {
  // Core State Management Pipelines
  const [coords, setCoords] = useState({ lat: 17.4399, lon: 78.4983 }); 
  const [locationName, setLocationName] = useState("Secunderabad, Telangana (India)");
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // Persistent Storage State
  const [favorites, setFavorites] = useState<PinnedLocation[]>([]);

  // Hydrate favorites from local storage on initial mount
  useEffect(() => {
    const saved = localStorage.getItem("weather_favorites");
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse favorites data:", e);
      }
    }
  }, []);

  // Sync metrics whenever coords shift
  useEffect(() => {
    async function fetchMetrics() {
      setLoading(true);
      setErrorMsg("");
      try {
        const data = await getWeatherData(coords.lat, coords.lon);
        setWeatherData(data);
      } catch (err) {
        console.error("Data ingestion failure:", err);
        setErrorMsg("Failed to synchronize live meteorological datasets.");
      } finally {
        setLoading(false);
      }
    }
    fetchMetrics();
  }, [coords]);

  const handleLocationSelect = (lat: number, lon: number, name: string) => {
    setCoords({ lat, lon });
    setLocationName(name);
  };

  // Add current active location to pinned list
  const toggleFavorite = () => {
    let updated: PinnedLocation[];
    const isPinned = favorites.some(f => f.lat === coords.lat && f.lon === coords.lon);
    
    if (isPinned) {
      updated = favorites.filter(f => !(f.lat === coords.lat && f.lon === coords.lon));
    } else {
      updated = [...favorites, { name: locationName.split(",")[0], lat: coords.lat, lon: coords.lon }];
    }
    
    setFavorites(updated);
    localStorage.setItem("weather_favorites", JSON.stringify(updated));
  };

  const isCurrentLocationPinned = favorites.some(f => f.lat === coords.lat && f.lon === coords.lon);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 p-6 text-white md:p-12">
      <div className="mx-auto max-w-5xl space-y-6">
        
        {/* Navigation & Command Header Frame */}
        <header className="flex flex-col justify-between gap-6 border-b border-white/10 pb-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl bg-gradient-to-r from-white via-slate-200 to-indigo-400 bg-clip-text text-transparent">
                Advanced Weather Intel
              </h1>
              <button 
                onClick={toggleFavorite}
                className={`mt-1 rounded-full p-1.5 border transition-all ${
                  isCurrentLocationPinned 
                    ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" 
                    : "bg-white/5 text-slate-400 border-white/10 hover:text-white"
                }`}
                title={isCurrentLocationPinned ? "Remove from Favorites" : "Pin to Favorites"}
              >
                ★
              </button>
            </div>
            <p className="text-sm text-slate-400 mt-1 font-medium">
              Active Focus: <span className="text-indigo-300">{locationName}</span>
            </p>
          </div>
          <SearchInput onLocationSelect={handleLocationSelect} />
        </header>

        {/* Favorites Quick-Access Bar */}
        {favorites.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-b border-white/5 pb-4">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 mr-2">Pinned:</span>
            {favorites.map((fav) => (
              <button
                key={`${fav.lat}-${fav.lon}`}
                onClick={() => handleLocationSelect(fav.lat, fav.lon, fav.name)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${
                  coords.lat === fav.lat && coords.lon === fav.lon
                    ? "bg-indigo-600 border-indigo-500 text-white"
                    : "bg-white/5 border-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                {fav.name}
              </button>
            ))}
          </div>
        )}

        {/* Dynamic Structural Switcher */}
        {loading ? (
          <div className="flex h-96 items-center justify-center rounded-3xl bg-white/5 border border-white/5 backdrop-blur-md">
            <div className="flex flex-col items-center gap-3">
              <div className="h-9 w-9 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
              <p className="text-sm text-slate-400 font-mono font-medium tracking-wide">Syncing satellite telemetry streams...</p>
            </div>
          </div>
        ) : errorMsg || !weatherData ? (
          <div className="flex h-64 items-center justify-center rounded-3xl bg-rose-950/20 border border-rose-500/20 backdrop-blur-md">
            <p className="font-semibold text-rose-400">{errorMsg || "Data blueprint exception."}</p>
          </div>
        ) : (
          <>
            <WeatherInsights weatherData={weatherData} />

            <HourlyChart hourlyData={weatherData.hourly} />

            <div className="grid gap-6 md:grid-cols-3">
              <section className="md:col-span-2 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 p-6 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Station Instruments</span>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-6xl font-black tracking-tighter md:text-7xl">
                      {Math.round(weatherData.current.temperature)}°
                    </span>
                    <span className="text-2xl text-slate-400 font-light">C</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-400">
                    WMO Synoptic Code Index: <span className="font-mono font-bold text-indigo-300">{weatherData.current.weatherCode}</span>
                  </p>
                </div>
                
                <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/5 pt-6 sm:grid-cols-3">
                  <div className="bg-slate-900/60 rounded-2xl p-4 border border-white/5 shadow-inner">
                    <p className="text-xs text-slate-400 font-medium">Relative Humidity</p>
                    <p className="text-2xl font-black mt-1 text-white">{weatherData.current.relativeHumidity}%</p>
                  </div>
                  <div className="bg-slate-900/60 rounded-2xl p-4 border border-white/5 shadow-inner">
                    <p className="text-xs text-slate-400 font-medium">Wind Velocity</p>
                    <p className="text-2xl font-black mt-1 text-white">
                      {weatherData.current.windSpeed} <span className="text-xs font-normal text-slate-400">km/h</span>
                    </p>
                  </div>
                  <div className="bg-slate-900/60 rounded-2xl p-4 border border-white/5 shadow-inner col-span-2 sm:col-span-1">
                    <p className="text-xs text-slate-400 font-medium">Wind Vector Bearing</p>
                    <p className="text-2xl font-black mt-1 text-white">{weatherData.current.windDirection}°</p>
                  </div>
                </div>
              </section>

              <section className="rounded-3xl bg-white/5 p-6 backdrop-blur-xl border border-white/10 shadow-2xl">
                <h3 className="text-sm font-bold uppercase tracking-widest text-indigo-400 mb-4">7-Day Macro Outlook</h3>
                <div className="space-y-4">
                  {weatherData.daily.dates.map((date, index) => (
                    <div key={date} className="flex items-center justify-between border-b border-white/5 pb-2.5 last:border-none last:pb-0">
                      <span className="text-sm font-semibold text-slate-300">
                        {new Date(date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                      </span>
                      <div className="flex gap-3 text-sm font-black">
                        <span className="text-white">{Math.round(weatherData.daily.maxTemperatures[index])}°</span>
                        <span className="text-slate-500 font-medium">{Math.round(weatherData.daily.minTemperatures[index])}°</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </>
        )}
      </div>
    </main>
  );
}