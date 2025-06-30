export function commandHelp(commands) {
    console.log("Welcome to the Pokedex!\n");
    console.log("Usage:\n");
    Object.entries(commands).forEach(([command, dict]) => {
        console.log(`${command}: ${dict.description}`);
    });
}
