import type { City } from '../types/weather';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export async function searchCity(query: string, signal?: AbortSignal): Promise<City[]> {
  const params = new URLSearchParams({
    name: query.trim(),
    count: '5',
    language: 'en',
    format: 'json',
  });

  const response = await fetch(`${GEOCODING_URL}?${params}`, { signal });

  if (!response.ok) {
    throw new Error('Failed to search cities');
  }

  const data: { results?: City[] } = await response.json();

  return data.results ?? [];
}
