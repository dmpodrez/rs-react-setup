import { useEffect, useState } from 'react';
import type { City } from '../types/weather';
import { searchCity } from '../services/weatherApi';

export function useCitySearch(city: string) {
  const [suggestions, setSuggestions] = useState<City[]>([]);

  useEffect(() => {
    if (city.trim().length < 2) {
      return;
    }
    const controller = new AbortController();

    const timeout = setTimeout(() => {
      searchCity(city, controller.signal)
        .then((results) => {
          if (!controller.signal.aborted) {
            setSuggestions(results);
          }
        })
        .catch(() => {
          if (!controller.signal.aborted) {
            setSuggestions([]);
          }
        });
    }, 300);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [city]);

  return { suggestions, setSuggestions };
}
