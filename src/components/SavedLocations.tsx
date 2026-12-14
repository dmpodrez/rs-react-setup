import WeatherCard from './WeatherCard';
import type { SavedLocation, Units } from '../types/weather';

interface SavedLocationsProps {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  onRefresh: (location: SavedLocation) => Promise<void>;
  onUnitsChange: (id: string, units: Units) => void;
}
export default function SavedLocations({
  locations,
  onRemove,
  onRefresh,
  onUnitsChange,
}: SavedLocationsProps) {
  return (
    <section className="saved-locations">
      <h2>Saved locations</h2>
      <ul className="saved-grid">
        {locations.map((item) => (
          <li key={item.id} className="saved-card">
            {!item.weather && <h3>{item.name}</h3>}
            {item.weather && (
              <WeatherCard city={item.name} weather={item.weather} units={item.units} />
            )}
            {item.error && <p role="alert">{item.error}</p>}
            <button
              type="button"
              disabled={item.status === 'loading'}
              onClick={() => void onRefresh(item)}
            >
              {item.status === 'loading' ? 'Loading...' : 'Refresh'}
            </button>
            <button
              type="button"
              onClick={() =>
                onUnitsChange(item.id, item.units === 'metric' ? 'imperial' : 'metric')
              }
            >
              {item.units === 'metric' ? '°C' : '°F'}
            </button>
            <button type="button" onClick={() => onRemove(item.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
