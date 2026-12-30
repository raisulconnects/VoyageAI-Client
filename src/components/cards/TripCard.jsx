"use client";

import Link from "next/link";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { HiHeart, HiOutlineCalendar, HiOutlineHeart, HiOutlineLocationMarker } from "react-icons/hi";
import api from "@/lib/api";
import PlaceImage from "@/components/common/PlaceImage";
import { STATUS_STYLES, formatDate, formatMoney } from "@/lib/ui";

const SHORT = { month: "short", day: "numeric" };

export default function TripCard({ trip }) {
  const [isSaved, setIsSaved] = useState(trip.saved || false);
  const queryClient = useQueryClient();

  const toggleSave = async () => {
    try {
      setIsSaved(!isSaved);
      await api.patch(`/trips/${trip._id}/save`);
      queryClient.invalidateQueries({ queryKey: ["trips"] });
      queryClient.invalidateQueries({ queryKey: ["savedTrips"] });
    } catch (error) {
      setIsSaved(isSaved);
      console.error("Failed to toggle save:", error);
    }
  };

  return (
    <article className="card group relative flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lift">
      <div className="relative h-52 flex-shrink-0 overflow-hidden">
        <PlaceImage src={trip.coverImage} alt="" sizes="(max-width: 768px) 100vw, 33vw" className="transition-transform duration-500 group-hover:scale-103" />
        <span className={`chip absolute bottom-4 left-4 ${STATUS_STYLES[trip.status] || STATUS_STYLES.Planning}`}>{trip.status || "Planning"}</span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold leading-snug">
          <Link href={`/dashboard/trips/${trip._id}`} className="after:absolute after:inset-0">{trip.title}</Link>
        </h3>
        <p className="mt-2 flex items-center gap-2 text-soft"><HiOutlineLocationMarker className="size-5 flex-shrink-0 text-coral" />{trip.destination}</p>
        <p className="mt-1 flex items-center gap-2 text-soft">
          <HiOutlineCalendar className="size-5 flex-shrink-0 text-lagoon" />
          {formatDate(trip.startDate, SHORT)}{trip.endDate && ` to ${formatDate(trip.endDate, SHORT)}`}
        </p>
        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="font-bold">{formatMoney(trip.budget)} <span className="font-normal text-muted">budget</span></span>
          {trip.progress !== undefined && (
            <span className="flex items-center gap-2 text-sm text-muted">
              <span className="h-2 w-16 overflow-hidden rounded-full bg-lagoon-tint"><span className="block h-full rounded-full bg-lagoon" style={{ width: `${trip.progress}%` }} /></span>
              {trip.progress}%
            </span>
          )}
        </div>
      </div>

      <button
        onClick={toggleSave}
        aria-pressed={isSaved}
        aria-label={isSaved ? `Remove ${trip.title} from saved trips` : `Save ${trip.title}`}
        className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-surface text-coral transition-colors hover:bg-coral-tint"
      >
        {isSaved ? <HiHeart className="size-6" /> : <HiOutlineHeart className="size-6" />}
      </button>
    </article>
  );
}
