import type { SimulationPlace } from "@/content/simulation";

export function SimulationPlaces({ places }: { places: SimulationPlace[] }) {
  return (
    <ul className="mt-4 grid gap-3">
      {places.map((place) => (
        <li key={place.name} className="rounded-xl border border-line bg-paper-raised px-4 py-3">
          <p className="font-semibold text-ink">{place.name}</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">{place.lives}</p>
          <p className="mt-1 text-sm leading-relaxed text-ink">{place.means}</p>
        </li>
      ))}
    </ul>
  );
}
