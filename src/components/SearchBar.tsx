import type { Units } from '../types/weather';

interface SearchBarProps {
  city: string;
  units: Units;
  onCityChange: (value: string) => void;
  onUnitsChange: (value: Units) => void;
  onSearch: () => void;
}
export default function SearchBar({
  city,
  units,
  onCityChange,
  onUnitsChange,
  onSearch,
}: SearchBarProps) {
  return (
    <form
      className="search-bar"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch();
      }}
    >
      <input
        type="text"
        value={city}
        onChange={(event) => onCityChange(event.target.value)}
        placeholder="Search for a city..."
        aria-label="City"
      />
      <select
        value={units}
        onChange={(event) => onUnitsChange(event.target.value as Units)}
        aria-label="Temperature units"
      >
        <option value="metric">°C</option>
        <option value="imperial">°F</option>
      </select>
      <button type="submit" disabled={!city.trim()}>
        Search
      </button>
    </form>
  );
}
