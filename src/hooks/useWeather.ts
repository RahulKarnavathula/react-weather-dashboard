import { useCallback, useEffect, useState } from 'react';
import { TemperatureUnit, WeatherData } from '../types/weather';
import { getCoordsByCity, getWeather } from '../services/weatherService';
import { useGeolocation } from './useGeolocation';

interface WeatherState {
  data: WeatherData | null;
  loading: boolean;
  error: string | null;
  unit: TemperatureUnit;
}

export function useWeather() {
  const geo = useGeolocation();
  const [state, setState] = useState<WeatherState>({ data: null, loading: true, error: null, unit: 'metric' });

  const fetchByCoords = useCallback(async (lat: number, lon: number, unit: TemperatureUnit) => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const data = await getWeather({ lat, lon }, unit);
      setState((prev) => ({ ...prev, data, loading: false }));
    } catch (err) {
      setState((prev) => ({ ...prev, error: (err as Error).message, loading: false }));
    }
  }, []);

  const searchCity = useCallback(async (city: string) => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const coords = await getCoordsByCity(city);
      const data = await getWeather(coords, state.unit);
      setState((prev) => ({ ...prev, data, loading: false }));
    } catch (err) {
      setState((prev) => ({ ...prev, error: (err as Error).message, loading: false }));
    }
  }, [state.unit]);

  const toggleUnit = useCallback(() => {
    setState((prev) => {
      const newUnit: TemperatureUnit = prev.unit === 'metric' ? 'imperial' : 'metric';
      if (prev.data) {
        const { city } = prev.data.current;
        getCoordsByCity(city)
          .then((coords) => getWeather(coords, newUnit))
          .then((data) => setState((s) => ({ ...s, data, loading: false })))
          .catch((err) => setState((s) => ({ ...s, error: (err as Error).message })));
      }
      return { ...prev, unit: newUnit, loading: !!prev.data };
    });
  }, []);

  useEffect(() => {
    if (geo.coords) fetchByCoords(geo.coords.lat, geo.coords.lon, state.unit);
    else if (!geo.loading && geo.error) {
      // fallback to Hyderabad
      fetchByCoords(17.385, 78.4867, state.unit);
    }
  }, [geo.coords, geo.loading, geo.error]);

  return { ...state, searchCity, toggleUnit };
}
