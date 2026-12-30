"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import DestinationCard from "@/components/cards/DestinationCard";
import useMediaQuery, { PINNED_QUERY } from "@/hooks/useMediaQuery";

const CARD = "h-96 w-[78vw] max-w-sm flex-shrink-0 snap-start lg:h-full lg:w-[26rem] lg:max-w-none";

// Large screens: the row slides sideways as you scroll down. Elsewhere: a row you swipe.
export default function PopularDestinationsSection() {
  const section = useRef(null);
  const viewport = useRef(null);
  const row = useRef(null);
  const [distance, setDistance] = useState(0);
  const pinned = useMediaQuery(PINNED_QUERY);

  const { data: destinations = [], isLoading } = useQuery({
    queryKey: ["popular-destinations"],
    queryFn: async () => {
      const res = await api.get("/destinations", { params: { limit: 6 } });
      return res.data.data.destinations;
    },
  });
  const hidden = !isLoading && destinations.length === 0;

  useEffect(() => {
    if (hidden) return;
    const measure = () => setDistance(Math.max(0, row.current.scrollWidth - viewport.current.clientWidth));
    const observer = new ResizeObserver(measure);
    observer.observe(row.current);
    observer.observe(viewport.current);
    return () => observer.disconnect();
  }, [hidden, destinations.length]);

  // Not useScroll({ target }): the section can be absent when there are no destinations.
  const { scrollY } = useScroll();
  const x = useTransform(scrollY, (y) => {
    if (!pinned || !section.current) return 0;
    const start = section.current.offsetTop - 72;
    return -Math.min(distance, Math.max(0, y - start));
  });

  // Tabbing to a card that is off to the side scrolls the page to where it shows.
  const revealCard = (e) => {
    if (!pinned || !e.target.matches(":focus-visible")) return;
    const card = e.target.closest("[data-card]");
    window.scrollTo({ top: section.current.offsetTop - 72 + Math.min(distance, card.offsetLeft) });
  };

  if (hidden) return null;

  return (
    <section ref={section} className="relative" style={pinned ? { height: `calc(100svh - 4.5rem + ${distance}px)` } : undefined}>
      <div className={`flex flex-col py-20 ${pinned ? "sticky top-18 h-[calc(100svh-4.5rem)] overflow-clip lg:py-12" : ""}`}>
        <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-2xl text-4xl font-bold sm:text-5xl">Places worth the flight</h2>
          <Link href="/explore" className="btn btn-secondary">See all destinations</Link>
        </div>
        <div className="wrap min-h-0 flex-1">
          <div
            ref={viewport}
            className={pinned ? "h-full" : "hide-scrollbar -mx-4 snap-x snap-mandatory scroll-px-4 overflow-x-auto px-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:h-[28rem]"}
          >
            <motion.div ref={row} style={{ x }} onFocus={revealCard} className="relative flex h-full w-max gap-5">
              {isLoading
                ? Array.from({ length: 4 }, (_, i) => <div key={i} className={`animate-pulse rounded-2xl bg-mist ${CARD}`} />)
                : destinations.map((dest) => (
                    <div key={dest._id} data-card className={CARD}>
                      <DestinationCard dest={dest} className="h-full" sizes="(max-width: 1023px) 78vw, 26rem" />
                    </div>
                  ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
