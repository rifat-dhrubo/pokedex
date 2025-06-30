import { State } from "./state.js";

export async function commandPokedex(state: State, ...args: string[]) {
  console.log("Your Pokedex:");
  const pokemon = state.pokedex.forEach((value) => {
    console.log(` - ${value.name}`);
  });
}
