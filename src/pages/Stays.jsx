// src/pages/Stays.jsx

import { useState } from "react";
import { stays as staysData } from "../data/stays";
import StaysList from "../components/StaysList";
import SearchModal from "../components/SearchModal";

export default function Stays() {
  const [filteredStays, setFilteredStays] = useState(staysData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [location, setLocation] = useState("");
  const [guests, setGuests] = useState(0);

  function applyFilters(city, totalGuests) {
    let filtered = staysData;

    if (city.trim() !== "") {
      filtered = filtered.filter((stay) =>
        stay.city.toLowerCase().includes(city.toLowerCase())
      );
    }

    if (totalGuests > 0) {
      filtered = filtered.filter((stay) => stay.maxGuests >= totalGuests);
    }

    setFilteredStays(filtered);
    setLocation(city);
    setGuests(totalGuests);
  }

  return (
    <div className="p-4 md:p-8">

      {/* Barra superior */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Stays in Finland</h1>

        {/* Botón para abrir modal */}
        <button
          className="border px-4 py-2 rounded-lg shadow-sm"
          onClick={() => setIsModalOpen(true)}
        >
          {location || "Add location"} · {guests > 0 ? guests : "Add guests"}
        </button>
      </div>

      {/* Lista de estancias */}
      <StaysList stays={filteredStays} />

      {/* Modal de búsqueda */}
      <SearchModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        applyFilters={applyFilters}
        initialLocation={location}
        initialGuests={guests}
      />
    </div>
  );
}
