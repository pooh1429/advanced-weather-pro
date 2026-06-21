// types/weather.ts
export interface CurrentWeather {
  time: string;
  temperature: number;
  windSpeed: number;
  windDirection: number;
  weatherCode: number;
  relativeHumidity: number;
}

export interface HourlyForecast {
  times: string[];
  temperatures: number[];
  weatherCodes: number[];
  precipitationProbabilities: number[];
}

export interface DailyForecast {
  dates: string[];
  weatherCodes: number[];
  maxTemperatures: number[];
  minTemperatures: number[];
  uvIndexMax: number[];
}

export interface WeatherData {
  latitude: number;
  longitude: number;
  timezone: string;
  current: CurrentWeather;
  hourly: HourlyForecast;
  daily: DailyForecast;
}