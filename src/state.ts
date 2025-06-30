import { stdin, stdout } from "process";
import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { _ } from "vitest/dist/chunks/reporters.d.BFLkQcL6";
import { PokeAPI } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State) => Promise<void>;
};

export type State = {
  readLine: Interface;
  commands: Record<string, CLICommand>;
  pokeApi: PokeAPI;
  nextLocationsURL?: string;
  prevLocationsURL?: string;
};

export function initState(): State {
  const pokeApi = new PokeAPI();
  const rl = createInterface({
    input: stdin,
    output: stdout,
    prompt: "pokedex >",
  });
  const commands = getCommands();
  return { readLine: rl, commands, pokeApi };
}
