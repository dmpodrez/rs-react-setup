import { useEffect, useState } from 'react';
import { getCharacterById } from '../services/characterApi';
import type { Character } from '../types/character';

export function useCharacterDetails(id: number) {
  const [character, setCharacter] = useState<Character | null>(null);
  const [completedRequest, setCompletedRequest] = useState<string | null>(null);

  const requestKey = String(id);
  const isValidId = Number.isSafeInteger(id) && id > 0;
  const isLoading = isValidId && completedRequest !== requestKey;
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (!isValidId) return;

    const controller = new AbortController();

    getCharacterById(id, controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return;

        setCharacter(data);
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
  }, [id, requestKey, isValidId]);

  return {
    character: isValidId && character?.id === id ? character : null,
    isLoading,
    error: isValidId ? (isLoading ? null : error) : 'Invalid character ID',
  };
}
