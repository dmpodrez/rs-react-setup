import type { Dispatch } from 'react';
import type { SavedLocationsAction } from '../reducers/savedLocationsReducer';
import { fetchWeather } from '../services/weatherApi';
import { readStorage, useLocalStorage } from './useLocalStorage';
import { useEffect, useReducer, useRef } from 'react';
import { savedLocationsReducer } from '../reducers/savedLocationsReducer';
import type { SavedLocation, Units } from '../types/weather';
export function useSavedLocations() {
  const [savedLocations, dispatch] = useReducer(savedLocationsReducer, [], () =>
    readStorage<SavedLocation[]>('saved-locations', []),
  );
  useLocalStorage('saved-locations', savedLocations);
  const controllers = useRef(new Map<string, AbortController>());

  useEffect(() => {
    const active = controllers.current;
    const initialLocations = readStorage<SavedLocation[]>('saved-locations', []);

    initialLocations.forEach((location) => {
      void refreshSavedLocation(location, dispatch, controllers);
    });

    return () => {
      active.forEach((controller) => controller.abort());
      active.clear();
    };
  }, []);
  const changeUnits = (id: string, units: Units) => {
    dispatch({ type: 'SET_UNITS', payload: { id, units } });
  };
  const addLocation = (location: SavedLocation) => {
    dispatch({ type: 'ADD_LOCATION', payload: location });
  };
  const removeLocation = (id: string) => {
    controllers.current.get(id)?.abort();
    controllers.current.delete(id);
    dispatch({ type: 'REMOVE_LOCATION', payload: id });
  };
  const refreshLocation = (location: SavedLocation) =>
    refreshSavedLocation(location, dispatch, controllers);

  return {
    savedLocations,
    addLocation,
    removeLocation,
    changeUnits,
    refreshLocation,
  };
}

async function refreshSavedLocation(
  location: SavedLocation,
  dispatch: Dispatch<SavedLocationsAction>,
  controllers: { current: Map<string, AbortController> },
) {
  controllers.current.get(location.id)?.abort();
  const controller = new AbortController();
  controllers.current.set(location.id, controller);
  dispatch({
    type: 'FETCH_START',
    payload: location.id,
  });

  try {
    const weather = await fetchWeather(location.latitude, location.longitude, controller.signal);
    if (controller.signal.aborted) return;

    dispatch({
      type: 'FETCH_SUCCESS',
      payload: { id: location.id, weather },
    });
  } catch {
    if (controller.signal.aborted) return;
    dispatch({
      type: 'FETCH_ERROR',
      payload: {
        id: location.id,
        error: 'Failed to fetch weather',
      },
    });
  } finally {
    if (controllers.current.get(location.id) === controller) {
      controllers.current.delete(location.id);
    }
  }
}
