import { exit } from "process";
import { State } from "./state.js";

export function commandExit(state: State) {
  console.log("Closing the Pokedex... Goodbye!");
  state.readLine.close();
  exit(0);
}
