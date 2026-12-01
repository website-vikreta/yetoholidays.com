import DestinationTicket from "@/components/sections/DestinationTicket";
import type { Destination } from "@/lib/data";

/** Every destination is international, so there is nothing to filter or group. */
export default function DestinationGrid({
  destinations,
}: {
  destinations: Destination[];
}) {
  return (
    <div className="reveal mt-10">
      <p className="text-xs text-ocean-800/75">
        Prices are starting fares per person and change with travel date,
        availability and departure city.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.map((destination) => (
          <DestinationTicket key={destination.slug} destination={destination} />
        ))}
      </div>
    </div>
  );
}
