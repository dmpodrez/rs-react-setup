import { searchCity, fetchWeather } from './weatherApi';

afterEach(() => {
  vi.unstubAllGlobals();
});
it('returns matching cities', async () => {
  const cities = [
    {
      id: 1,
      name: 'Gdansk',
      latitude: 54.35,
      longitude: 18.65,
      country: 'Poland',
    },
  ];

  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ results: cities }),
    }),
  );

  const result = await searchCity('Gdansk');

  expect(result).toEqual(cities);
});
it('returns an empty array when no cities are found', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({}),
    }),
  );

  expect(await searchCity('Unknown')).toEqual([]);
});
it('handles city search error', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));

  await expect(searchCity('Gdansk')).rejects.toThrow('Failed to search cities');
});
it('returns current weather', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          current: {
            temperature_2m: 5,
            weather_code: 0,
          },
        }),
    }),
  );

  const result = await fetchWeather(54.35, 18.65);

  expect(result).toEqual({
    tempC: 5,
    code: 0,
    fetchedAt: expect.any(Number),
  });
});
it('handles weather fetch error', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));

  await expect(fetchWeather(54.35, 18.65)).rejects.toThrow('Failed to fetch weather');
});
