import { useEffect, useRef, useState } from 'react';
import type { City, Weather } from '../types/weather';
import { fetchWeather } from '../services/weatherApi';

export function useWeather() {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => controllerRef.current?.abort();
  }, []);

  const cancelWeather = () => {
    controllerRef.current?.abort();
    setIsLoading(false);
  };

  const loadWeather = async (location: City) => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setIsLoading(true);
    setError(null);
    try {
      const result = await fetchWeather(location.latitude, location.longitude, controller.signal);
      if (!controller.signal.aborted) setWeather(result);
    } catch {
      if (controller.signal.aborted) return;
      setWeather(null);
      setError('Failed to fetch weather');
    } finally {
      if (!controller.signal.aborted) setIsLoading(false);
    }
  };
  return {
    weather,
    setWeather,
    isLoading,
    error,
    setError,
    loadWeather,
    cancelWeather,
  };
}
