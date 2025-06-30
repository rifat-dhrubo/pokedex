import { stdin, stdout } from "process";
import { createInterface, type Interface } from "readline";
import { getCommands } from "./command_regsitry.js";
import { _ } from "vitest/dist/chunks/reporters.d.BFLkQcL6";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State) => void;
};

export type State = {
  readLine: Interface;
  commands: Record<string, CLICommand>;
};

export function initState(): State {
  const rl = createInterface({
    input: stdin,
    output: stdout,
    prompt: "pokedex >",
  });
  const commands = getCommands();
  return { readLine: rl, commands };
}
