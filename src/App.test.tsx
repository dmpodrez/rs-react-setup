import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { App } from './App';
import { MemoryRouter } from 'react-router';
import { mockCharacter, mockMorty } from './test/fixtures';
// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockImplementation((url: string) => {
      if (url.endsWith('/character/1')) {
        return Promise.resolve(new Response(JSON.stringify(mockCharacter)));
      }

      const params = new URL(url).searchParams;
      const page = params.get('page');
      const search = params.get('name')?.toLowerCase() ?? '';

      const characters = [mockCharacter, mockMorty].filter((character) =>
        character.name.toLowerCase().includes(search),
      );

      if (characters.length === 0) {
        return Promise.resolve(new Response(null, { status: 404 }));
      }

      return Promise.resolve(
        new Response(
          JSON.stringify({
            info: {
              count: characters.length,
              pages: characters.length,
              next: null,
              prev: null,
            },
            results: characters.slice(page === '2' ? 1 : 0, page === '2' ? 2 : 1),
          }),
        ),
      );
    }),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

function renderCatalog() {
  return render(
    <MemoryRouter initialEntries={['/?page=1']}>
      <App />
    </MemoryRouter>,
  );
}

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

describe('Catalog interactions', () => {
  it('searches characters by name', async () => {
    const user = userEvent.setup();
    renderCatalog();

    await screen.findByRole('link', { name: 'Rick Sanchez' });

    await user.type(screen.getByRole('searchbox'), 'Morty');

    expect(await screen.findByRole('link', { name: 'Morty Smith' })).toBeInTheDocument();

    expect(screen.queryByRole('link', { name: 'Rick Sanchez' })).not.toBeInTheDocument();
  });

  it('navigates between catalog pages', async () => {
    const user = userEvent.setup();
    renderCatalog();

    await screen.findByRole('link', { name: 'Rick Sanchez' });

    await user.click(screen.getByRole('button', { name: 'Next' }));

    expect(await screen.findByRole('link', { name: 'Morty Smith' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Previous' }));

    expect(await screen.findByRole('link', { name: 'Rick Sanchez' })).toBeInTheDocument();
  });
});
