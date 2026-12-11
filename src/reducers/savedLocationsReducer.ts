import type { SavedLocation, Units, Weather } from '../types/weather';

export type SavedLocationsAction =
  | { type: 'ADD_LOCATION'; payload: SavedLocation }
  | { type: 'REMOVE_LOCATION'; payload: string }
  | { type: 'SET_UNITS'; payload: { id: string; units: Units } }
  | { type: 'FETCH_START'; payload: string }
  | { type: 'FETCH_SUCCESS'; payload: { id: string; weather: Weather } }
  | { type: 'FETCH_ERROR'; payload: { id: string; error: string } };
export function savedLocationsReducer(
  state: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] {
  switch (action.type) {
    case 'ADD_LOCATION':
      if (state.some((item) => item.id === action.payload.id)) {
        return state;
      }
      return [...state, action.payload];
    case 'REMOVE_LOCATION':
      return state.filter((item) => item.id !== action.payload);
    case 'SET_UNITS':
      return state.map((item) =>
        item.id === action.payload.id ? { ...item, units: action.payload.units } : item,
      );
    case 'FETCH_START':
      return state.map((item) =>
        item.id === action.payload ? { ...item, status: 'loading', error: undefined } : item,
      );
    case 'FETCH_SUCCESS':
      return state.map((item) =>
        item.id === action.payload.id
          ? {
              ...item,
              weather: action.payload.weather,
              status: 'success',
              error: undefined,
            }
          : item,
      );
    case 'FETCH_ERROR':
      return state.map((item) =>
        item.id === action.payload.id
          ? {
              ...item,
              status: 'error',
              error: action.payload.error,
            }
          : item,
      );
    default:
      return state;
  }
}
