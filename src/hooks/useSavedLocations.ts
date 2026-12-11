import { useReducer } from 'react';
import { savedLocationsReducer } from '../reducers/savedLocationsReducer';
import type { SavedLocation } from '../types/weather';
export function useSavedLocations() {
  const [savedLocations, dispatch] = useReducer(savedLocationsReducer, []);

  const addLocation = (location: SavedLocation) => {
    dispatch({
      type: 'ADD_LOCATION',
      payload: location,
    });
  };
  const removeLocation = (id: string) => {
    dispatch({
      type: 'REMOVE_LOCATION',
      payload: id,
    });
  };
  return {
    savedLocations,
    addLocation,
    removeLocation,
  };
}
