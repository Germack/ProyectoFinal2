import { useState } from "react";
import CitySuggest from "./CitySuggest";

export default function SearchModal({ onSearch }) {
  const [open, setOpen] = useState(false);
  const [location, setLocation] = useState("");
  const [adults, setAdults] = useState(0);
  const [children, setChildren] = useState(0);

  const totalGuests = adults + children;

  const handleSearch = () => {
    onSearch(location, totalGuests);
    setOpen(false);
  };

  return (
    <>
      <div
        className="border rounded-xl p-3 flex justify-between items-center cursor-pointer"
        onClick={() => setOpen(true)}
      >
        <span className="text-gray-600">{location || "Add location"}</span>
        <span className="text-gray-600">
          {totalGuests > 0 ? `${totalGuests} guests` : "Add guests"}
        </span>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-start pt-20">
          <div className="bg-white p-6 rounded-xl w-[90%] md:w-[500px] relative">

            {/* Location */}
            <div className="mb-4 relative">
              <label className="text-xs uppercase">Location</label>
              <input
                type="text"
                className="w-full border rounded p-2"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
              {location && (
                <CitySuggest value={location} onSelect={setLocation} />
              )}
            </div>

            {/* Guests */}
            <div className="mb-4">
              <label className="text-xs uppercase">Guests</label>

              <div className="flex items-center gap-4 mt-2">
                <button onClick={() => setAdults(Math.max(adults - 1, 0))}>-</button>
                <span>Adults: {adults}</span>
                <button onClick={() => setAdults(adults + 1)}>+</button>
              </div>

              <div className="flex items-center gap-4 mt-2">
                <button onClick={() => setChildren(Math.max(children - 1, 0))}>-</button>
                <span>Children: {children}</span>
                <button onClick={() => setChildren(children + 1)}>+</button>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end mt-4">
              <button
                className="bg-black text-white px-4 py-2 rounded-xl"
                onClick={handleSearch}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
