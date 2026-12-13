import { fetchWeather } from '../services/weatherApi';
import { readStorage, useLocalStorage } from './useLocalStorage';
import { useReducer } from 'react';
import { savedLocationsReducer } from '../reducers/savedLocationsReducer';
import type { SavedLocation, Units } from '../types/weather';
export function useSavedLocations() {
  const [savedLocations, dispatch] = useReducer(savedLocationsReducer, [], () =>
    readStorage<SavedLocation[]>('saved-locations', []),
  );
  useLocalStorage('saved-locations', savedLocations);
  const changeUnits = (id: string, units: Units) => {
    dispatch({ type: 'SET_UNITS', payload: { id, units } });
  };
  const addLocation = (location: SavedLocation) => {
    dispatch({ type: 'ADD_LOCATION', payload: location });
  };
  const removeLocation = (id: string) => {
    dispatch({ type: 'REMOVE_LOCATION', payload: id });
  };
  const refreshLocation = async (location: SavedLocation) => {
    dispatch({
      type: 'FETCH_START',
      payload: location.id,
    });

    try {
      const weather = await fetchWeather(location.latitude, location.longitude);

      dispatch({
        type: 'FETCH_SUCCESS',
        payload: { id: location.id, weather },
      });
    } catch {
      dispatch({
        type: 'FETCH_ERROR',
        payload: {
          id: location.id,
          error: 'Failed to fetch weather',
        },
      });
    }
  };
  return {
    savedLocations,
    addLocation,
    removeLocation,
    changeUnits,
    refreshLocation,
  };
}
