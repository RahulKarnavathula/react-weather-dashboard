export interface Coordinates {
  lat: number;
  lon: number;
}

export type TemperatureUnit = 'metric' | 'imperial';

export interface CurrentWeather {
  city: string;
  country: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  visibility: number;
  uvIndex: number;
  description: string;
  icon: string;
  condition: WeatherCondition;
  sunrise: number;
  sunset: number;
  updatedAt: number;
}

export interface DailyForecast {
  date: number;
  tempMin: number;
  tempMax: number;
  description: string;
  icon: string;
  condition: WeatherCondition;
  humidity: number;
  windSpeed: number;
}

export interface HourlyForecast {
  time: number;
  temp: number;
  icon: string;
  condition: WeatherCondition;
}

export type WeatherCondition =
  | 'clear'
  | 'clouds'
  | 'rain'
  | 'drizzle'
  | 'thunderstorm'
  | 'snow'
  | 'mist'
  | 'unknown';

export interface WeatherData {
  current: CurrentWeather;
  daily: DailyForecast[];
  hourly: HourlyForecast[];
}
