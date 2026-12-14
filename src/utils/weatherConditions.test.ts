import { getWeatherCondition } from './weatherConditions';

describe('getWeatherCondition', () => {
  it.each([
    [0, 'Clear sky'],
    [1, 'Partly cloudy'],
    [2, 'Partly cloudy'],
    [3, 'Cloudy'],
    [45, 'Fog'],
    [48, 'Fog'],
    [51, 'Drizzle'],
    [61, 'Rain'],
    [71, 'Snow'],
    [80, 'Rain showers'],
    [85, 'Snow showers'],
    [95, 'Thunderstorm'],
  ])('returns condition for code %i', (code, label) => {
    expect(getWeatherCondition(code).label).toBe(label);
  });
});
