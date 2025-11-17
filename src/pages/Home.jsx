import { useState } from "react";
import SearchModal from "../components/SearchModal";
import StayList from "../components/StayList";
import { filterStays } from "../hooks/useFilterStays";

export default function Home() {
  const [filtered, setFiltered] = useState(null);

  const handleSearch = (city, guests) => {
    const result = filterStays(city, guests);
    setFiltered(result);
  };

  return (
    <div className="p-6">
      <SearchModal onSearch={handleSearch} />
      <StayList filtered={filtered} />
    </div>
  );
}
