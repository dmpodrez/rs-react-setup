import { useState } from 'react';
import type { City, Weather } from '../types/weather';
import { fetchWeather } from '../services/weatherApi';

export function useWeather() {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadWeather = async (location: City) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await fetchWeather(location.latitude, location.longitude);
      setWeather(result);
    } catch {
      setWeather(null);
      setError('Failed to fetch weather');
    } finally {
      setIsLoading(false);
    }
  };
  return {
    weather,
    setWeather,
    isLoading,
    error,
    setError,
    loadWeather,
  };
}
