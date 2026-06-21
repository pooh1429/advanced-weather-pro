// utils/weatherService.ts
import { WeatherData } from "../types/weather";

export async function getWeatherData(lat: number, lon: number): Promise<WeatherData> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max&timezone=auto`;

  const response = await fetch(url, { next: { revalidate: 900 } });

  if (!response.ok) {
    throw new Error("Failed to fetch weather data");
  }

  const data = await response.json();

  return {
    latitude: data.latitude,
    longitude: data.longitude,
    timezone: data.timezone,
    current: {
      time: data.current.time,
      temperature: data.current.temperature_2m,
      windSpeed: data.current.wind_speed_10m,
      windDirection: data.current.wind_direction_10m,
      weatherCode: data.current.weather_code,
      relativeHumidity: data.current.relative_humidity_2m,
    },
    hourly: {
      times: data.hourly.time,
      temperatures: data.hourly.temperature_2m,
      weatherCodes: data.hourly.weather_code,
      precipitationProbabilities: data.hourly.precipitation_probability,
    },
    daily: {
      dates: data.daily.time,
      weatherCodes: data.daily.weather_code,
      maxTemperatures: data.daily.temperature_2m_max,
      minTemperatures: data.daily.temperature_2m_min,
      uvIndexMax: data.daily.uv_index_max,
    },
  };
}