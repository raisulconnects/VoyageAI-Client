"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { HiArrowLeft, HiOutlineCalendar, HiOutlineCurrencyDollar, HiOutlineSparkles, HiStar } from "react-icons/hi";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import PlaceImage from "@/components/common/PlaceImage";
import { CATEGORY_STYLES, rememberDestination } from "@/lib/ui";

export default function DestinationDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();

  const { data: dest, isLoading } = useQuery({
    queryKey: ["destination", params.id],
    queryFn: async () => {
      const res = await api.get(`/destinations/${params.id}`);
      return res.data.data;
    },
  });

  if (isLoading) {
    return <div className="flex min-h-[70vh] items-center justify-center"><span className="spinner" role="status" aria-label="Loading" /></div>;
  }

  if (!dest) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="page-title">We couldn&apos;t find that destination</h1>
        <Link href="/explore" className="btn btn-primary">Explore destinations</Link>
      </div>
    );
  }

  const planTrip = () => {
    rememberDestination(dest.name);
    router.push(user ? "/ai-planner" : "/register");
  };

  return (
    <>
      <div className="relative isolate -mt-22 flex min-h-[75vh] flex-col justify-between overflow-hidden bg-ink">
        <div className="absolute inset-0 -z-10">
          <PlaceImage src={dest.image} alt={dest.name} sizes="100vw" loading="eager" />
          <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/15 to-ink/35" />
        </div>
        <div className="wrap pt-26">
          <Link href="/explore" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-surface px-4 font-semibold text-ink hover:bg-mist">
            <HiArrowLeft /> All destinations
          </Link>
        </div>
        <div className="wrap pb-12 pt-24 text-white">
          <span className={`chip ${CATEGORY_STYLES[dest.category] || CATEGORY_STYLES.Urban}`}>{dest.category}</span>
          <h1 className="mt-4 text-5xl font-extrabold leading-none sm:text-7xl">{dest.name}</h1>
          <p className="mt-4 flex items-center gap-1.5 text-lg font-semibold">
            <HiStar className="size-5 text-sun" /> {dest.rating}
            {dest.reviews != null && <span className="font-normal">from {dest.reviews.toLocaleString("en-US")} reviews</span>}
          </p>
        </div>
      </div>

      <div className="wrap grid gap-12 py-14 lg:grid-cols-[1fr_24rem] lg:py-20">
        <div>
          <p className="max-w-3xl font-display text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">{dest.description}</p>
          {dest.longDescription && <p className="mt-6 max-w-[68ch] text-lg leading-relaxed text-soft">{dest.longDescription}</p>}

          {dest.highlights?.length > 0 && (
            <section className="mt-14">
              <h2 className="mb-4 text-3xl font-bold">Don&apos;t miss</h2>
              <ul className="divide-y divide-line border-y border-line">
                {dest.highlights.map((item) => <li key={item} className="py-4 text-xl font-semibold">{item}</li>)}
              </ul>
            </section>
          )}
        </div>

        <aside className="h-fit rounded-2xl bg-sun-tint p-7 lg:sticky lg:top-24">
          <dl className="space-y-6">
            <div>
              <dt className="flex items-center gap-2 text-soft"><HiOutlineCalendar className="size-5" /> Best time to visit</dt>
              <dd className="mt-1 text-lg font-bold">{dest.bestTimeToVisit || "Year-round"}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-2 text-soft"><HiOutlineCurrencyDollar className="size-5" /> Daily budget</dt>
              <dd className="mt-1 text-lg font-bold">{dest.estimatedDailyBudget || "Varies"}</dd>
            </div>
          </dl>
          <button onClick={planTrip} className="btn btn-primary mt-8 w-full"><HiOutlineSparkles className="size-5" /> Plan this trip with AI</button>
          <Link href="/add-destination" className="btn btn-secondary mt-3 w-full">Add it myself</Link>
        </aside>
      </div>
    </>
  );
}
