import { savedLocationsReducer } from './savedLocationsReducer';
import type { SavedLocation, Weather } from '../types/weather';

const location: SavedLocation = {
  id: '1',
  name: 'Gdansk',
  latitude: 54.35,
  longitude: 18.65,
  units: 'metric',
  status: 'idle',
};

const weather: Weather = {
  tempC: 5,
  code: 0,
  fetchedAt: 123456,
};
it('stores weather and clears previous error', () => {
  const result = savedLocationsReducer([{ ...location, status: 'error', error: 'Network error' }], {
    type: 'FETCH_SUCCESS',
    payload: { id: location.id, weather },
  });

  expect(result[0]).toEqual({
    ...location,
    weather,
    status: 'success',
    error: undefined,
  });
});
it('does not add duplicate locations', () => {
  const result = savedLocationsReducer([location], {
    type: 'ADD_LOCATION',
    payload: location,
  });

  expect(result).toHaveLength(1);
});
it('removes a saved location', () => {
  const result = savedLocationsReducer([location], {
    type: 'REMOVE_LOCATION',
    payload: location.id,
  });

  expect(result).toEqual([]);
});
it('changes temperature units', () => {
  const result = savedLocationsReducer([location], {
    type: 'SET_UNITS',
    payload: {
      id: location.id,
      units: 'imperial',
    },
  });

  expect(result[0]?.units).toBe('imperial');
});
it('starts loading weather', () => {
  const result = savedLocationsReducer([location], {
    type: 'FETCH_START',
    payload: location.id,
  });

  expect(result[0]?.status).toBe('loading');
});
it('handles weather error', () => {
  const result = savedLocationsReducer([location], {
    type: 'FETCH_ERROR',
    payload: {
      id: location.id,
      error: 'Network error',
    },
  });

  expect(result[0]?.status).toBe('error');
  expect(result[0]?.error).toBe('Network error');
});
it('adds a new location', () => {
  const result = savedLocationsReducer([], {
    type: 'ADD_LOCATION',
    payload: location,
  });

  expect(result).toEqual([location]);
});
