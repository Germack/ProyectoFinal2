import { stays } from "../data/stays";
import StayCard from "./StayCard";

export default function StayList({ filtered }) {
  const data = filtered || stays;

  if (data.length === 0) {
    return (
      <p className="text-gray-500 text-center mt-8">
        No stays found for your search.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-6 justify-center mt-6">
      {data.map((stay) => (
        <StayCard key={stay.title} stay={stay} />
      ))}
    </div>
  );
}
