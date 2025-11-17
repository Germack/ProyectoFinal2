import { stays } from "../data/stays";

export default function CitySuggest({ value, onSelect }) {
  const uniqueCities = [...new Set(stays.map((s) => s.city))];

  const filtered = uniqueCities.filter((city) =>
    city.toLowerCase().includes(value.toLowerCase())
  );

  return (
    <div className="absolute w-full bg-white rounded-lg shadow-lg mt-2 p-2">
      {filtered.map((city) => (
        <p
          key={city}
          onClick={() => onSelect(city)}
          className="p-2 cursor-pointer hover:bg-gray-200 rounded"
        >
          {city}
        </p>
      ))}
    </div>
  );
}
