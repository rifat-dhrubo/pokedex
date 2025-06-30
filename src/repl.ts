import { createInterface } from "node:readline";

import { stdin, stdout } from "process";
import { getCommands } from "./command_regsitry.js";

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
}

export function startREPL(input = stdin, output = stdout, prompt = "") {
  const rl = createInterface({
    input,
    output,
    prompt: "pokedex >",
  });

  rl.on("line", async (input) => {
    const words = cleanInput(input);
    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const commands = getCommands();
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
      command.callback(commands);
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      }
    }

    rl.prompt();
  });
}
