import { exit } from "process";
export function commandExit() {
    console.log("Closing the Pokedex... Goodbye!");
    exit(0);
}
