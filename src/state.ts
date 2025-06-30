import { stdin, stdout } from "process";
import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";
import { Cache } from "./pokecache.js";
import { Pokemon } from "./type.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  readLine: Interface;
  commands: Record<string, CLICommand>;
  pokeApi: PokeAPI;
  nextLocationsURL?: string;
  prevLocationsURL?: string;
  pokedex: Map<string, Pokemon>;
};

export function initState(interval: number): State {
  const cache = new Cache(interval);
  const pokeApi = new PokeAPI(cache);
  const pokedex = new Map();
  const rl = createInterface({
    input: stdin,
    output: stdout,
    prompt: "pokedex >",
  });
  const commands = getCommands();
  return { readLine: rl, commands, pokeApi, pokedex };
}
