import { Link, useParams, useSearchParams } from 'react-router';
import { useCharacterDetails } from '../hooks/useCharacterDetails';

export function CharacterDetails() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const { character, isLoading, error } = useCharacterDetails(Number(id));

  return (
    <>
      <Link to={`/?${searchParams.toString()}`}>Close</Link>

      {isLoading && <p>Loading...</p>}
      {error && <p role="alert">{error}</p>}

      {!isLoading && !error && character && (
        <article className="character-details">
          <img src={character.image} alt={character.name} />
          <h2>{character.name}</h2>
          <p>Status: {character.status}</p>
          <p>Species: {character.species}</p>
          <p>Gender: {character.gender}</p>
          <p>Origin: {character.origin.name}</p>
          <p>Location: {character.location.name}</p>
        </article>
      )}
    </>
  );
}
