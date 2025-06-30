import { createInterface } from "node:readline";

import { stdin, stdout } from "process";
import { getCommands } from "./commands.js";
import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
}

export async function startREPL(state: State) {
  const { readLine: rl, commands } = state;

  rl.on("line", async (input) => {
    const words = cleanInput(input);
    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const commandName = words[0];
    const command = commands[commandName];
    if (!command) {
      console.log(
        `Unknown command: "${commandName}". Type "help" for a list of commands.`
      );
      rl.prompt();
      return;
    }
    try {
      await command.callback(state);
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      }
    }

    rl.prompt();
  });
}
