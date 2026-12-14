import AppHeader from './components/AppHeader';
import type { SavedLocation } from './types/weather';
/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import { useSavedLocations } from './hooks/useSavedLocations';
import SearchBar from './components/SearchBar';
import CitySuggestions from './components/CitySuggestions';
import SavedLocations from './components/SavedLocations';
import WeatherCard from './components/WeatherCard';
import { useWeatherSearch } from './hooks/useWeatherSearch';
import ErrorTrigger from './components/ErrorTrigger';
function createSavedLocation(search: ReturnType<typeof useWeatherSearch>): SavedLocation | null {
  if (!search.selectedCity || !search.weather) return null;

  return {
    id: String(search.selectedCity.id),
    name: search.selectedCity.name,
    latitude: search.selectedCity.latitude,
    longitude: search.selectedCity.longitude,
    units: search.units,
    weather: search.weather,
    status: 'success',
  };
}

export function App() {
  const search = useWeatherSearch();
  const { savedLocations, addLocation, removeLocation, changeUnits, refreshLocation } =
    useSavedLocations();
  const handleSaveLocation = () => {
    const location = createSavedLocation(search);
    if (location) addLocation(location);
  };

  return (
    <main>
      <AppHeader />
      <SearchBar
        city={search.city}
        units={search.units}
        onCityChange={search.handleCityChange}
        onUnitsChange={search.setUnits}
        onSearch={search.handleSearch}
      />
      <CitySuggestions suggestions={search.suggestions} onSelect={search.handleCitySelect} />
      {search.isLoading && <p>Loading weather...</p>}

      {search.error && <p role="alert">{search.error}</p>}

      {search.weather && (
        <WeatherCard
          city={search.selectedCity?.name ?? search.city}
          weather={search.weather}
          units={search.units}
        />
      )}
      {search.weather && search.selectedCity && (
        <button type="button" onClick={handleSaveLocation}>
          Save location
        </button>
      )}
      <SavedLocations
        locations={savedLocations}
        onRemove={removeLocation}
        onRefresh={refreshLocation}
        onUnitsChange={changeUnits}
      />
      <ErrorTrigger />
    </main>
  );
}
