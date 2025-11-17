// src/components/Header.jsx

export default function Header({ location, guests, onOpenModal }) {
  return (
    <header className="flex justify-between items-center py-6">
      {/* Logo */}
      <img
        src="/logo.svg"
        alt="Windbnb"
        className="w-32"
      />

      {/* Search bar */}
      <div
        className="flex items-center border rounded-2xl shadow-md overflow-hidden cursor-pointer"
        onClick={onOpenModal}
      >
        <div className="px-4 py-2 border-r">
          <span className="text-sm">{location || "Add location"}</span>
        </div>

        <div className="px-4 py-2 border-r">
          <span className="text-sm">
            {guests > 0 ? `${guests} guests` : "Add guests"}
          </span>
        </div>

        <div className="px-4 py-2 text-red-500">
          <i className="fas fa-search"></i>
        </div>
      </div>
    </header>
  );
}
