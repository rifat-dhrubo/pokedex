import { State } from "./state.js";

export async function commandHelp(state: State) {
  const { commands } = state;
  console.log("Welcome to the Pokedex!\n");
  console.log("Usage:\n");

  Object.entries(commands).forEach(([command, dict]) => {
    console.log(`${command}: ${dict.description}`);
  });
}
