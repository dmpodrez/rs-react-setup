import { Link } from 'react-router';
import type { Character } from '../types/character';

interface CharacterCardProps {
  character: Character;
  query: string;
}

export function CharacterCard({ character, query }: CharacterCardProps) {
  return (
    <article>
      <img src={character.image} alt={character.name} width={150} />
      <h3>
        <Link to={`/character/${character.id}?${query}`}>{character.name}</Link>
      </h3>
      <p>
        {character.status} — {character.species}
      </p>
    </article>
  );
}
