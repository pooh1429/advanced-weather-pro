// components/WeatherInsights.tsx
"use client";

import { WeatherData } from "../types/weather";

interface WeatherInsightsProps {
  weatherData: WeatherData;
}

export default function WeatherInsights({ weatherData }: WeatherInsightsProps) {
  const currentTemp = weatherData.current.temperature;
  const code = weatherData.current.weatherCode;
  
  const upcomingRainProbabilities = weatherData.hourly.precipitationProbabilities.slice(0, 6);
  const maxRainProbabilityAhead = Math.max(...upcomingRainProbabilities);

  let alertTitle = "Atmospheric Scan Normal";
  let alertMessage = "Conditions are stable. Enjoy your day!";
  let badgeColor = "bg-indigo-500/10 text-indigo-300 border-indigo-500/20";
  let diagnosticTip = "Perfect weather for outdoor activities.";

  if (currentTemp >= 35) {
    alertTitle = "Extreme Heat Advisory";
    alertMessage = `It is extremely hot today (${Math.round(currentTemp)}°C). High risk of heat exhaustion.`;
    badgeColor = "bg-rose-500/10 text-rose-300 border-rose-500/20";
    diagnosticTip = "Limit direct sunlight exposure, wear loose clothing, and stay heavily hydrated.";
  } else if (currentTemp <= 10) {
    alertTitle = "Low Temperature Alert";
    alertMessage = "Cold weather front active. Temperatures are dropping significantly.";
    badgeColor = "bg-cyan-500/10 text-cyan-300 border-cyan-500/20";
    diagnosticTip = "Layer up properly before heading outside.";
  }

  const isRainingNow = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code);
  const isThunderstorm = [95, 96, 99].includes(code);

  if (isThunderstorm) {
    alertTitle = "Severe Thunderstorm Active";
    alertMessage = "Lightning risks and convective turbulent storms detected nearby.";
    badgeColor = "bg-amber-500/10 text-amber-300 border-amber-500/20";
    diagnosticTip = "Seek indoor shelter immediately. Disconnect sensitive electronic gear.";
  } else if (isRainingNow) {
    alertTitle = "Active Precipitation Detected";
    alertMessage = "It is currently raining. Atmospheric moisture levels are high.";
    badgeColor = "bg-blue-500/10 text-blue-300 border-blue-500/20";
    diagnosticTip = "Make sure to carry an umbrella and wear slip-resistant footwear.";
  } else if (maxRainProbabilityAhead >= 40) {
    alertTitle = "Precipitation Imminent";
    alertMessage = `Data shows up to a ${maxRainProbabilityAhead}% chance of incoming rain over the next few hours.`;
    badgeColor = "bg-sky-500/10 text-sky-300 border-sky-500/20";
    diagnosticTip = "It's about to rain soon. Don't get caught unprepared—carry an umbrella with you!";
  } else if (code === 0 || code === 1) {
    if (currentTemp >= 28) {
      alertTitle = "Bright & Sunny Conditions";
      alertMessage = "Clear skies with high solar radiation. It is quite hot today.";
      badgeColor = "bg-yellow-500/10 text-yellow-300 border-yellow-500/20";
      diagnosticTip = "Apply UV sunscreen protection and carry cooling hydration elements.";
    }
  }

  return (
    <div className="w-full rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 p-6 border border-white/10 backdrop-blur-xl shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div className="space-y-1.5">
        <div className="flex items-center gap-3">
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider border ${badgeColor}`}>
            {alertTitle}
          </span>
        </div>
        <p className="text-base font-semibold text-white mt-2">{alertMessage}</p>
        <p className="text-sm text-slate-400">{diagnosticTip}</p>
      </div>
      <div className="text-xs font-mono text-slate-500 border border-white/5 rounded-xl p-2 bg-black/20 self-stretch md:self-auto flex items-center justify-center">
        Predictive Matrix: Active
      </div>
    </div>
  );
}