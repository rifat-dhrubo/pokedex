import { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]) {
  const locationName = args[0];
  console.log(`Exploring ${locationName}...`);
  const location = await state.pokeApi.fetchLocation(locationName);
  console.log("Found Pokemon:");
  location.pokemon_encounters.map((encounter) => {
    console.log(encounter.pokemon.name);
  });
}
