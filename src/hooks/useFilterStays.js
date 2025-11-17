import { stays } from "../data/stays";

export function filterStays(city, guests) {
  return stays.filter((stay) => {
    const matchCity =
      !city ||
      stay.city.toLowerCase().includes(city.toLowerCase());

    const matchGuests = guests === 0 || stay.maxGuests >= guests;

    return matchCity && matchGuests;
  });
}
