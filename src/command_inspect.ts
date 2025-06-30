import { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]) {
  const pokemonName = args[0];
  const pokemon = state.pokedex.get(pokemonName);
  if (pokemon) {
    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);
    console.log(`Stats: `);
    pokemon.stats.forEach((stat) => {
      console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
    });
    console.log(`Types: `);
    pokemon.types.forEach((type) => {
      console.log(`  -${type.type.name}`);
    });
  } else {
    console.log(`Did not encounter ${pokemonName}`);
  }
}
