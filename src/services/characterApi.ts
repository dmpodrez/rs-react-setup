import type { Character, CharactersResponse } from '../types/character';

const BASE_URL = 'https://rickandmortyapi.com/api';

export async function getCharacters(
  page: number,
  search: string,
  signal?: AbortSignal,
): Promise<CharactersResponse> {
  const params = new URLSearchParams({
    page: String(page),
    name: search,
  });

  const response = await fetch(`${BASE_URL}/character?${params}`, { signal });
  if (response.status === 404) {
    return {
      info: {
        count: 0,
        pages: 0,
        next: null,
        prev: null,
      },
      results: [],
    };
  }
  if (!response.ok) {
    throw new Error('Failed to fetch characters');
  }

  return response.json();
}
export async function getCharacterById(id: number, signal?: AbortSignal): Promise<Character> {
  const response = await fetch(`${BASE_URL}/character/${id}`, { signal });
  if (!response.ok) {
    throw new Error('Failed to fetch character');
  }

  return response.json();
}
