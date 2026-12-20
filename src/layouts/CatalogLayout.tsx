import { Navigate, Outlet, useLocation, useSearchParams } from 'react-router';
import { useCharacters } from '../hooks/useCharacters';
import { CharacterCard } from '../components/CharacterCard';
import { Pagination } from '../components/Pagination';
function parsePage(value: string | null): number {
  const page = Number(value ?? '1');
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

export function CatalogLayout() {
  const { pathname, search, hash } = useLocation();
  const params = new URLSearchParams(search);
  const page = String(parsePage(params.get('page')));

  if (params.get('page') !== page) {
    params.set('page', page);

    return <Navigate to={{ pathname, search: `?${params.toString()}`, hash }} replace />;
  }

  return <CatalogContent />;
}

function CatalogContent() {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = parsePage(searchParams.get('page'));

  const search = searchParams.get('search') ?? '';

  const { characters, totalPages, isLoading, error } = useCharacters(page, search);
  return (
    <div className="catalog-layout">
      <section className="catalog">
        <h2>Character Catalog</h2>
        <input
          type="search"
          placeholder="Search characters..."
          value={search}
          onChange={(event) =>
            setSearchParams({
              page: '1',
              search: event.target.value,
            })
          }
        />
        {isLoading && <p>Loading...</p>}
        {error && <p>{error}</p>}
        <div className="character-grid">
          {!isLoading &&
            !error &&
            characters.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                query={searchParams.toString()}
              />
            ))}
        </div>
        {!isLoading && !error && characters.length === 0 && <p>No characters found.</p>}
        <Pagination
          page={page}
          totalPages={totalPages}
          isLoading={isLoading}
          onPageChange={(nextPage) => setSearchParams({ page: String(nextPage), search })}
        />
      </section>
      <aside className="details-panel">
        <Outlet />
      </aside>
    </div>
  );
}
