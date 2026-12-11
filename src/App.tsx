/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import { useState } from 'react';
import SearchBar from './components/SearchBar';
import type { City, Units } from './types/weather';
import { useCitySearch } from './hooks/useCitySearch';
import CitySuggestions from './components/CitySuggestions';
import WeatherCard from './components/WeatherCard';
import { useWeather } from './hooks/useWeather';
export function App() {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');
  const { suggestions, setSuggestions } = useCitySearch(city);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const { weather, setWeather, isLoading, error, setError, loadWeather } = useWeather();
  const handleCityChange = (value: string) => {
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
  return (
    <main>
      <h1>Weather Dashboard — start here</h1>
      <SearchBar
        city={city}
        units={units}
        onCityChange={handleCityChange}
        onUnitsChange={setUnits}
        onSearch={handleSearch}
      />
      <CitySuggestions
        suggestions={suggestions}
        onSelect={(item) => {
          setSelectedCity(item);
          setSuggestions([]);
        }}
      />
      {isLoading && <p>Loading weather...</p>}

      {error && <p role="alert">{error}</p>}

      {weather && <WeatherCard city={selectedCity?.name ?? city} weather={weather} units={units} />}
    </main>
  );
}
