import { useState } from 'react';
import type { City, Units } from '../types/weather';
import { useCitySearch } from './useCitySearch';
import { useWeather } from './useWeather';
export function useWeatherSearch() {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');
  const { suggestions, setSuggestions } = useCitySearch(city);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const { weather, setWeather, isLoading, error, setError, loadWeather, cancelWeather } =
    useWeather();
  const handleCityChange = (value: string) => {
    cancelWeather();
    setCity(value);
    setSelectedCity(null);
    setSuggestions([]);
    setWeather(null);
    setError(null);
  };
  const handleSearch = async () => {
    const location = selectedCity ?? suggestions[0];

    if (!location) {
      setError('City not found');
      return;
    }
    setSelectedCity(location);
    await loadWeather(location);
  };
  const handleCitySelect = (item: City) => {
    cancelWeather();
    setWeather(null);
    setError(null);
    setSelectedCity(item);
    setSuggestions([]);
  };
  return {
    city,
    units,
    setUnits,
    suggestions,
    setSuggestions,
    selectedCity,
    setSelectedCity,
    weather,
    isLoading,
    error,
    handleCityChange,
    handleSearch,
    handleCitySelect,
  };
}
