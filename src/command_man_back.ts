import { exit } from "process";
import { State } from "./state.js";

export async function commandMapBack(state: State) {
  const locations = await state.pokeApi.fetchLocations(state.prevLocationsURL);
  locations.results.forEach((location) => {
    console.log(location.name);
  });
  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous;
}
