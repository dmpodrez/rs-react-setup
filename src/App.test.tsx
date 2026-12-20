import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { App } from './App';
import { MemoryRouter } from 'react-router';
import { mockCharacter } from './test/fixtures';
// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockImplementation((url: string) => {
      if (url.endsWith('/character/1')) {
        return Promise.resolve(new Response(JSON.stringify(mockCharacter)));
      }

      return Promise.resolve(
        new Response(
          JSON.stringify({
            info: {
              count: 1,
              pages: 1,
              next: null,
              prev: null,
            },
            results: [mockCharacter],
          }),
        ),
      );
    }),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('App', () => {
  it('renders the starting heading', async () => {
    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: /character catalog/iu })).toBeInTheDocument();

    expect(await screen.findByRole('link', { name: 'Rick Sanchez' })).toBeInTheDocument();
  });

  it('opens and closes character details', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <App />
      </MemoryRouter>,
    );

    await user.click(await screen.findByRole('link', { name: 'Rick Sanchez' }));

    expect(await screen.findByText('Gender: Male')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Close' }));

    expect(screen.queryByText('Gender: Male')).not.toBeInTheDocument();
  });
});
