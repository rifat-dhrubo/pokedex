import { stdin, stdout } from "process";
import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";
import { Cache } from "./pokecache.js";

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
  const cache = new Cache(20000);
  const pokeApi = new PokeAPI(cache);
  const rl = createInterface({
    input: stdin,
    output: stdout,
    prompt: "pokedex >",
  });
  const commands = getCommands();
  return { readLine: rl, commands, pokeApi };
}
