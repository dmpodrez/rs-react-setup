import { Outlet, useSearchParams } from 'react-router';
import { useCharacters } from '../hooks/useCharacters';
import { CharacterCard } from '../components/CharacterCard';
import { Pagination } from '../components/Pagination';
export function CatalogLayout() {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawPage = Number(searchParams.get('page') ?? '1');
  const page = Number.isSafeInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const search = searchParams.get('search') ?? '';

  const { characters, totalPages, isLoading, error } = useCharacters(page, search);
  return (
    <>
      <section>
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
        {!isLoading &&
          !error &&
          characters.map((character) => (
            <CharacterCard
              key={character.id}
              character={character}
              query={searchParams.toString()}
            />
          ))}

        {!isLoading && !error && characters.length === 0 && <p>No characters found.</p>}
        <Pagination
          page={page}
          totalPages={totalPages}
          isLoading={isLoading}
          onPageChange={(nextPage) => setSearchParams({ page: String(nextPage), search })}
        />
      </section>
      <aside>
        <Outlet />
      </aside>
    </>
  );
}
