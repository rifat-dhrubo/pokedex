import { commandHelp } from "./commaind_help.js";
import { type CLICommand } from "./state.js";
import { commandExit } from "./command_exit.js";
import { commandMap } from "./command_map.js";
import { commandMapBack } from "./command_map_back.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Get the next page of locations",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Get the previous page of locations",
      callback: commandMapBack,
    },
    explore: {
      name: "explore",
      description: "Explore pokemons of a location",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Catch a pokemon at a locaiton",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "Inspect a pokemon stats from pokedex",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "List the names of the pokemon from pokedex",
      callback: commandPokedex,
    },
  };
}
