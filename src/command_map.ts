import { exit } from "process";
import { State } from "./state.js";

export async function commandMap(state: State) {
  const locations = await state.pokeApi.fetchLocations(state.nextLocationsURL);
  locations.results.forEach((location) => {
    console.log(location.name);
  });
  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous;
}
