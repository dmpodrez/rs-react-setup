import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { App } from './App';

afterEach(() => {
  vi.unstubAllGlobals();
});

function renderRoute(route: string) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
}

function mockError(status: number) {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockImplementation(() => Promise.resolve(new Response(null, { status }))),
  );
}

describe('Catalog errors', () => {
  it.each([
    [404, '/?page=1', 'No characters found.'],
    [500, '/?page=1', 'Failed to fetch characters'],
    [500, '/character/1', 'Failed to fetch character'],
    [404, '/character/abc', 'Invalid character ID'],
  ])('handles HTTP %s at %s', async (status, route, message) => {
    mockError(status);
    renderRoute(route);

    expect(await screen.findByText(message, { exact: true })).toBeInTheDocument();

    await screen.findByText(
      status === 404 ? 'No characters found.' : 'Failed to fetch characters',
      { exact: true },
    );
  });
});
