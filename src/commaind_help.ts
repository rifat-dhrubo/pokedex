import { exit } from "process";
import { getCommands } from "./command_regsitry.js";
import { CLICommand } from "src/command.js";

export function commandHelp(commands: Record<string, CLICommand>) {
  console.log("Welcome to the Pokedex!\n");
  console.log("Usage:\n");

  Object.entries(commands).forEach(([command, dict]) => {
    console.log(`${command}: ${dict.description}`);
  });
}
