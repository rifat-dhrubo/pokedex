import { State } from "./state.js";

function getRandomInt(max = 10) {
  return Math.floor(Math.random() * max);
}

export async function commandCatch(state: State, ...args: string[]) {
  const pokemonName = args[0];
  console.log(`Throwing a Pokeball at ${pokemonName}...`);
  const pokemon = await state.pokeApi.fetchPokemon(pokemonName);
  const chance = getRandomInt(10 + pokemon.base_experience);
  console.log("Found Pokemon:");
  if (chance > 50) {
    console.log(`${pokemonName} was caught!`);
    state.pokedex.set(pokemonName, pokemon);
  } else {
    console.log(`${pokemonName} escaped!`);
  }
}
