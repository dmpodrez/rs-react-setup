import type { City } from '../types/weather';

interface CitySuggestionsProps {
  suggestions: City[];
  onSelect: (city: City) => void;
}
export default function CitySuggestions({ suggestions, onSelect }: CitySuggestionsProps) {
  return (
    <ul className="city-suggestions">
      {suggestions.map((item) => (
        <li key={item.id}>
          <button type="button" onClick={() => onSelect(item)}>
            {item.name}, {item.country}
          </button>
        </li>
      ))}
    </ul>
  );
}
