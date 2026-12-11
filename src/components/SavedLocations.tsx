import type { SavedLocation } from '../types/weather';

interface SavedLocationsProps {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
}
export default function SavedLocations({ locations, onRemove }: SavedLocationsProps) {
  return (
    <section>
      <h2>Saved locations</h2>
      <ul>
        {locations.map((item) => (
          <li key={item.id}>
            {item.name}
            <button type="button" onClick={() => onRemove(item.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
