import { Pokemon } from "./type.js";
import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache: Cache;
  constructor(cache: Cache) {
    this.#cache = cache;
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    let url = `${PokeAPI.baseURL}/location-area`;
    if (pageURL != null) {
      url = pageURL;
    }
    const cacheEntry = this.#cache.get<ShallowLocations>(url);
    if (cacheEntry != null) {
      return cacheEntry;
    }

    try {
      const response = await fetch(url, {
        method: "GET",
        mode: "cors",
      });

      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }

      const data = (await response.json()) as ShallowLocations;
      this.#cache.add(url, data);

      return data;
    } catch (error) {
      throw new Error(`Error fetching locations: ${(error as Error).message}`);
    }
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const cacheEntry = this.#cache.get<Location>(url);
    if (cacheEntry != null) {
      return cacheEntry;
    }
    try {
      const response = await fetch(url, {
        method: "GET",
        mode: "cors",
      });

      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }

      const data = (await response.json()) as Location;
      this.#cache.add(url, data);
      return data;
    } catch (error) {
      throw new Error(
        `Error fetching location '${locationName}': ${(error as Error).message}`
      );
    }
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    const cacheEntry = this.#cache.get<Pokemon>(url);
    if (cacheEntry != null) {
      return cacheEntry;
    }
    try {
      const response = await fetch(url, {
        method: "GET",
        mode: "cors",
      });

      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }

      const data = (await response.json()) as Pokemon;
      this.#cache.add(url, data);
      return data;
    } catch (error) {
      throw new Error(
        `Error fetching Pokemon '${pokemonName}': ${(error as Error).message}`
      );
    }
  }
}

export type ShallowLocations = {
  count: number;
  next: string;
  previous: string;
  results: { name: string; url: string }[];
};

export interface Location {
  encounter_method_rates: EncounterMethodRate[];
  game_index: number;
  id: number;
  location: {
    name: string;
    url: string;
  };
  name: string;
  names: { language: { name: string; url: string }; name: string }[];
  pokemon_encounters: PokemonEncounters[];
}

interface EncounterMethodRate {
  encounter_method: { name: string; url: string };
  version_details: {
    rate: number;
    version: {
      name: string;
      url: string;
    };
  }[];
}

interface PokemonEncounters {
  pokemon: { name: string; url: string };
  version_details: {
    encounter_details: {
      chance: number;
      condition_values: any[];
      max_level: number;
      method: { name: string; url: string };
      min_level: number;
    }[];
    max_chance: number;
    version: { name: string; url: string };
  }[];
}
