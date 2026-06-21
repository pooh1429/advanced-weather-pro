// components/SearchInput.tsx
"use client";

import { useState, useEffect } from "react";
import { useDebounce } from "../hooks/useDebounce";

interface GeocodeCity {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
}

interface SearchInputProps {
  onLocationSelect: (lat: number, lon: number, name: string) => void;
}

export default function SearchInput({ onLocationSelect }: SearchInputProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GeocodeCity[]>([]);
  const [loading, setLoading] = useState(false);
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    async function searchCity() {
      if (!debouncedQuery || debouncedQuery.length < 3) {
        setResults([]);
        return;
      }
      setLoading(true);
      try {
        const res = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(debouncedQuery)}&count=5&language=en&format=json`
        );
        const data = await res.json();
        setResults(data.results || []);
      } catch (err) {
        console.error("Geocoding error:", err);
      } finally {
        setLoading(false);
      }
    }
    searchCity();
  }, [debouncedQuery]);

  return (
    <div className="relative w-full max-w-md">
      <input
        type="text"
        placeholder="Search for a city..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full rounded-xl bg-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-400 border border-white/10 focus:border-indigo-500 focus:outline-none backdrop-blur-md"
      />
      
      {loading && <div className="absolute right-3 top-3 text-xs text-indigo-400">Searching...</div>}

      {results.length > 0 && (
        <ul className="absolute z-50 mt-2 w-full rounded-xl bg-slate-900/95 border border-white/10 p-2 backdrop-blur-xl shadow-2xl max-h-60 overflow-y-auto">
          {results.map((city) => (
            <li key={city.id}>
              <button
                onClick={() => {
                  const displayName = `${city.name}, ${city.admin1 || ""} (${city.country})`;
                  onLocationSelect(city.latitude, city.longitude, displayName);
                  setQuery("");
                  setResults([]);
                }}
                className="w-full text-left rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/10 transition-colors"
              >
                <span className="font-semibold text-white">{city.name}</span>
                {city.admin1 && `, ${city.admin1}`} <span className="text-xs text-slate-400">({city.country})</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}