import { render, screen } from '@testing-library/react';
import { App } from './App';
import userEvent from '@testing-library/user-event';
import { searchCity, fetchWeather } from './services/weatherApi';

vi.mock('./services/weatherApi');

beforeEach(() => {
  localStorage.clear();
  vi.resetAllMocks();
});

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).

const city = {
  id: 1,
  name: 'Gdansk',
  latitude: 54.35,
  longitude: 18.65,
  country: 'Poland',
};

const weather = {
  tempC: 5,
  code: 0,
  fetchedAt: 123456,
};
describe('App', () => {
  it('renders the starting heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
  });
  it('searches for a city and displays weather', async () => {
    vi.mocked(searchCity).mockResolvedValue([city]);
    vi.mocked(fetchWeather).mockResolvedValue(weather);

    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByRole('textbox', { name: 'City' }), 'Gdansk');

    await user.click(await screen.findByRole('button', { name: 'Gdansk, Poland' }));

    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByText('5°C')).toBeInTheDocument();
  });
});

describe('Saved locations and units', () => {
  it('saves and removes a location', async () => {
    vi.mocked(searchCity).mockResolvedValue([city]);
    vi.mocked(fetchWeather).mockResolvedValue(weather);

    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByRole('textbox', { name: 'City' }), 'Gdansk');

    await user.click(await screen.findByRole('button', { name: 'Gdansk, Poland' }));

    await user.click(screen.getByRole('button', { name: 'Search' }));

    await user.click(await screen.findByRole('button', { name: 'Save location' }));

    expect(screen.getByRole('button', { name: 'Remove' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Remove' }));

    expect(screen.queryByRole('button', { name: 'Remove' })).not.toBeInTheDocument();
  });
  it('switches temperature units', async () => {
    vi.mocked(searchCity).mockResolvedValue([city]);
    vi.mocked(fetchWeather).mockResolvedValue(weather);

    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByRole('textbox', { name: 'City' }), 'Gdansk');

    await user.click(await screen.findByRole('button', { name: 'Gdansk, Poland' }));

    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByText('5°C')).toBeInTheDocument();

    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Temperature units' }),
      'imperial',
    );

    expect(screen.getByText('41°F')).toBeInTheDocument();
  });
});
