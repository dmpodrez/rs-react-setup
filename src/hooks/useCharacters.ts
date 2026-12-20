import { useEffect, useState } from 'react';
import { getCharacters } from '../services/characterApi';
import type { Character } from '../types/character';

export function useCharacters(page: number, search: string) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [completedRequest, setCompletedRequest] = useState<string | null>(null);

  const requestKey = JSON.stringify([page, search]);
  const isLoading = completedRequest !== requestKey;
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();

    getCharacters(page, search, controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return;

        setCharacters(data.results);
        setTotalPages(data.info.pages);
        setError(null);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;

        setError(err instanceof Error ? err.message : 'Unknown error');
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCompletedRequest(requestKey);
        }
      });
    return () => controller.abort();
  }, [page, search, requestKey]);

  return {
    characters,
    totalPages,
    isLoading,
    error: isLoading ? null : error,
  };
}
