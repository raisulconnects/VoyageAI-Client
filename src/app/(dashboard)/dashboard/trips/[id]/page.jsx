"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { HiArrowLeft, HiOutlinePencilAlt } from "react-icons/hi";
import api from "@/lib/api";
import DayPlan from "@/components/common/DayPlan";
import PlaceImage from "@/components/common/PlaceImage";
import { STATUS_STYLES, formatDate, formatMoney } from "@/lib/ui";

function MoneyList({ title, rows }) {
  return (
    <section className="card p-6">
      <h2 className="mb-3 text-2xl font-bold">{title}</h2>
      <dl className="divide-y divide-line">
        {rows.map(([name, value], i) => (
          <div key={i} className="flex justify-between gap-4 py-3"><dt className="text-soft">{name}</dt><dd className="font-semibold">{formatMoney(value)}</dd></div>
        ))}
        <div className="flex justify-between gap-4 pt-4 text-lg font-bold"><dt>Total</dt><dd>{formatMoney(rows.reduce((sum, [, value]) => sum + value, 0))}</dd></div>
      </dl>
    </section>
  );
}

export default function TripDetailPage() {
  const params = useParams();

  const { data: trip, isLoading } = useQuery({
    queryKey: ["trip", params.id],
    queryFn: async () => {
      const res = await api.get(`/trips/${params.id}`);
      return res.data.data;
    },
  });

  if (isLoading) {
    return <div className="flex h-96 items-center justify-center"><span className="spinner" role="status" aria-label="Loading" /></div>;
  }

  if (!trip) {
    return (
      <div className="flex h-96 flex-col items-center justify-center gap-4 text-center">
        <h1 className="page-title">We couldn&apos;t find that trip</h1>
        <Link href="/my-trips" className="btn btn-primary">Back to My Trips</Link>
      </div>
    );
  }

  const hasSide = trip.budgetBreakdown?.length > 0 || trip.expenses?.length > 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link href="/my-trips" className="inline-flex min-h-11 items-center gap-2 font-semibold text-soft hover:text-ink"><HiArrowLeft /> My Trips</Link>
        <Link href={`/dashboard/trips/${params.id}/edit`} className="btn btn-secondary"><HiOutlinePencilAlt className="size-5" /> Edit trip</Link>
      </div>

      <header className="relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-3xl bg-ink p-6 text-white sm:min-h-96 sm:p-10">
        <div className="absolute inset-0 -z-10">
          <PlaceImage src={trip.coverImage} alt="" sizes="(max-width: 768px) 100vw, 80vw" loading="eager" />
          <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/25 to-transparent" />
        </div>
        <span className={`chip w-fit ${STATUS_STYLES[trip.status] || STATUS_STYLES.Planning}`}>{trip.status || "Planning"}</span>
        <h1 className="mt-3 text-4xl font-bold sm:text-6xl">{trip.title}</h1>
        <p className="mt-2 text-lg">{trip.destination}</p>
      </header>

      <dl className="card grid gap-5 p-6 sm:grid-cols-3">
        {[["Starts", formatDate(trip.startDate)], ["Ends", formatDate(trip.endDate)], ["Budget", formatMoney(trip.budget)]].map(([name, value]) => (
          <div key={name}><dt className="text-muted">{name}</dt><dd className="font-display text-2xl font-bold tracking-tight">{value}</dd></div>
        ))}
      </dl>

      <div className={`grid items-start gap-6 ${hasSide ? "lg:grid-cols-[2fr_1fr]" : ""}`}>
        <div className="space-y-6">
          {trip.itinerary?.length > 0 ? (
            <section className="card p-6 sm:p-8">
              <h2 className="mb-6 text-2xl font-bold">Day by day</h2>
              <DayPlan days={trip.itinerary} />
            </section>
          ) : (
            <section className="rounded-2xl bg-sun-tint p-6 sm:p-8">
              <h2 className="text-2xl font-bold">No day-by-day plan yet</h2>
              <p className="mb-5 mt-2 text-soft">The AI planner can write one for you and save it as a new trip.</p>
              <Link href="/ai-planner" className="btn btn-primary">Open AI planner</Link>
            </section>
          )}
          {trip.notes && (
            <section className="card p-6 sm:p-8">
              <h2 className="mb-3 text-2xl font-bold">Notes</h2>
              <p className="max-w-[68ch] whitespace-pre-wrap leading-relaxed text-soft">{trip.notes}</p>
            </section>
          )}
        </div>
        {hasSide && (
          <div className="space-y-6">
            {trip.budgetBreakdown?.length > 0 && <MoneyList title="Budget" rows={trip.budgetBreakdown.map((i) => [i.name, i.value])} />}
            {trip.expenses?.length > 0 && <MoneyList title="Spent" rows={trip.expenses.map((i) => [i.day, i.amount])} />}
          </div>
        )}
      </div>
    </div>
  );
}
