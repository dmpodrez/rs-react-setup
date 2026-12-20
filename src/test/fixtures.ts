import type { Character } from '../types/character';

export const mockCharacter: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  image: 'https://example.com/rick.jpeg',
  gender: 'Male',
  origin: {
    name: 'Earth (C-137)',
    url: '',
  },
  location: {
    name: 'Citadel of Ricks',
    url: '',
  },
};

export const mockMorty: Character = {
  ...mockCharacter,
  id: 2,
  name: 'Morty Smith',
  image: 'https://example.com/morty.jpeg',
};
