export default function StayCard({ stay }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden transition w-full md:w-[45%] lg:w-[30%]">
      <img
        src={stay.photo}
        alt={stay.title}
        className="w-full object-cover rounded-xl aspect-3/2"
      />

      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <div className="text-sm text-gray-500">
            {stay.type} · {stay.beds}
          </div>

          <span className="text-sm font-semibold text-yellow-500">
            ⭐ {stay.rating}
          </span>
        </div>

        <h3 className="text-lg font-semibold text-gray-800 mb-1">
          {stay.title}
        </h3>
      </div>
    </div>
  );
}
