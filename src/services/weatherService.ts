import { Coordinates, TemperatureUnit, WeatherCondition, WeatherData } from '../types/weather';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY as string;
const BASE = 'https://api.openweathermap.org/data/2.5';
const ONE_CALL = 'https://api.openweathermap.org/data/3.0/onecall';

function mapCondition(id: number): WeatherCondition {
  if (id >= 200 && id < 300) return 'thunderstorm';
  if (id >= 300 && id < 400) return 'drizzle';
  if (id >= 500 && id < 600) return 'rain';
  if (id >= 600 && id < 700) return 'snow';
  if (id >= 700 && id < 800) return 'mist';
  if (id === 800) return 'clear';
  if (id > 800) return 'clouds';
  return 'unknown';
}

export async function getCoordsByCity(city: string): Promise<Coordinates> {
  const res = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`);
  const data = await res.json() as Array<{ lat: number; lon: number }>;
  if (!data.length) throw new Error(`City "${city}" not found`);
  return { lat: data[0].lat, lon: data[0].lon };
}

export async function getWeather(coords: Coordinates, unit: TemperatureUnit): Promise<WeatherData> {
  const [currentRes, forecastRes] = await Promise.all([
    fetch(`${BASE}/weather?lat=${coords.lat}&lon=${coords.lon}&units=${unit}&appid=${API_KEY}`),
    fetch(`${BASE}/forecast?lat=${coords.lat}&lon=${coords.lon}&units=${unit}&cnt=40&appid=${API_KEY}`),
  ]);

  if (!currentRes.ok || !forecastRes.ok) throw new Error('Failed to fetch weather data');

  const current = await currentRes.json() as any;
  const forecast = await forecastRes.json() as any;

  const hourly = (forecast.list as any[]).slice(0, 8).map((h: any) => ({
    time: h.dt,
    temp: Math.round(h.main.temp),
    icon: h.weather[0].icon,
    condition: mapCondition(h.weather[0].id),
  }));

  // Group 3-hour intervals into daily
  const dailyMap = new Map<string, any[]>();
  (forecast.list as any[]).forEach((item: any) => {
    const day = new Date(item.dt * 1000).toDateString();
    if (!dailyMap.has(day)) dailyMap.set(day, []);
    dailyMap.get(day)!.push(item);
  });

  const daily = Array.from(dailyMap.entries()).slice(0, 7).map(([, items]) => {
    const temps = items.map((i: any) => i.main.temp);
    const mid = items[Math.floor(items.length / 2)];
    return {
      date: mid.dt,
      tempMin: Math.round(Math.min(...temps)),
      tempMax: Math.round(Math.max(...temps)),
      description: mid.weather[0].description,
      icon: mid.weather[0].icon,
      condition: mapCondition(mid.weather[0].id),
      humidity: mid.main.humidity,
      windSpeed: Math.round(mid.wind.speed),
    };
  });

  return {
    current: {
      city: current.name,
      country: current.sys.country,
      temp: Math.round(current.main.temp),
      feelsLike: Math.round(current.main.feels_like),
      humidity: current.main.humidity,
      windSpeed: Math.round(current.wind.speed),
      windDirection: current.wind.deg,
      visibility: Math.round(current.visibility / 1000),
      uvIndex: 0,
      description: current.weather[0].description,
      icon: current.weather[0].icon,
      condition: mapCondition(current.weather[0].id),
      sunrise: current.sys.sunrise,
      sunset: current.sys.sunset,
      updatedAt: Date.now(),
    },
    daily,
    hourly,
  };
}
