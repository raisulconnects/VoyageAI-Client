import Link from "next/link";
import Image from "next/image";
import { rememberDestination, unsplash } from "@/lib/ui";

const places = [
  { name: "Kyoto, Japan", photo: "photo-1493976040374-85c8e12f0c0e", pose: "-rotate-6 translate-y-3" },
  { name: "Santorini, Greece", photo: "photo-1570077188670-e3a8d69ac5ff", pose: "z-10" },
  { name: "Bali, Indonesia", photo: "photo-1537996194471-e657df975ab4", pose: "rotate-6 translate-y-3" },
];

// Shown on the dashboard when no trip is coming up. A photo opens the planner with that place filled in.
export default function NoTripsCard() {
  return (
    <div className="sunset grid items-center gap-10 overflow-hidden rounded-3xl p-8 text-night sm:p-12 xl:grid-cols-[1fr_auto]">
      <div>
        <h2 className="max-w-lg text-3xl font-extrabold sm:text-5xl">Nothing booked in yet. Where to?</h2>
        <p className="mt-3 max-w-md text-lg">Pick a place to start with, or give the planner your own.</p>
        <Link href="/ai-planner" className="btn mt-6 bg-night text-white hover:bg-night/85">Plan a trip</Link>
      </div>
      <div className="flex justify-center px-2 pb-4">
        {places.map((place, i) => (
          <Link
            key={place.name}
            href="/ai-planner"
            onClick={() => rememberDestination(place.name)}
            aria-label={`Plan a trip to ${place.name}`}
            className={`relative h-40 w-28 flex-shrink-0 overflow-hidden rounded-2xl border-4 border-white shadow-lift transition-transform duration-300 hover:z-20 hover:-translate-y-2 focus-visible:z-20 sm:h-56 sm:w-44 ${i ? "-ml-4 sm:-ml-8" : ""} ${place.pose}`}
          >
            <Image src={unsplash(place.photo, 500)} alt="" fill sizes="176px" className="object-cover" />
            <span className="absolute inset-0 bg-linear-to-t from-ink/85 to-transparent to-55%" />
            <span className={`absolute bottom-3 font-display font-bold text-white sm:text-lg ${i === 2 ? "right-3" : "left-3"}`}>{place.name.split(",")[0]}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
