import axios from "axios";

export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: { name: string; url: string };
  location: { name: string; url: string };
  image: string;
  episode: string[];
  url: string;
  created: string;
}

export interface CharactersPage {
  info: { count: number; pages: number; next: string | null; prev: string | null };
  results: Character[];
}

export const fetchCharacters = async (page: number): Promise<CharactersPage> => {
  const resp = await axios.get(`https://rickandmortyapi.com/api/character`, { params: { page } });
  return resp.data;
};

export const fetchCharacterById = async (id: string): Promise<Character> => {
  const resp = await axios.get(`https://rickandmortyapi.com/api/character/${id}`);
  return resp.data;
};
