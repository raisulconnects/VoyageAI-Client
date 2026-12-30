"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { HiOutlineLocationMarker, HiOutlineSparkles } from "react-icons/hi";
import { useAuth } from "@/context/AuthContext";
import { rememberDestination } from "@/lib/ui";
import BackgroundVideo from "@/components/common/BackgroundVideo";

const ideas = ["Kyoto, Japan", "Santorini, Greece", "Bali, Indonesia", "Patagonia, Argentina"];

export default function HeroSection() {
  const [place, setPlace] = useState("");
  const { user } = useAuth();
  const router = useRouter();

  const startPlan = (destination) => {
    if (destination.trim()) rememberDestination(destination.trim());
    router.push(user ? "/ai-planner" : "/register");
  };

  return (
    <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col justify-between overflow-hidden bg-ink">
      <BackgroundVideo name="hero" alt="Boat crossing a turquoise bay below green hills" preload />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-ink/85 via-ink/45 via-45% to-ink/45" />

      <div className="wrap pt-14 sm:pt-20">
        <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
          Name a place. Get the whole trip planned.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-white sm:text-xl">
          VoyageAI writes a day-by-day itinerary around your budget, your time and the way you like to travel.
        </p>
      </div>

      <div className="wrap pb-18 pt-12 sm:pb-14">
        <form
          onSubmit={(e) => { e.preventDefault(); startPlan(place); }}
          className="flex max-w-3xl flex-col gap-3 rounded-2xl bg-white p-3 shadow-lift sm:flex-row sm:items-center"
        >
          <label className="flex min-h-14 flex-1 items-center gap-3 rounded-xl px-3 focus-within:bg-mist">
            <HiOutlineLocationMarker className="size-6 flex-shrink-0 text-coral" />
            <span className="sr-only">Where do you want to go?</span>
            <input
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              placeholder="Where to?"
              className="h-14 w-full bg-transparent text-lg font-semibold text-ink outline-none placeholder:text-muted"
            />
          </label>
          <button type="submit" className="btn btn-primary min-h-14 px-7 text-lg">
            <HiOutlineSparkles className="size-5" /> Plan my trip
          </button>
        </form>
        <div className="mt-4 flex flex-wrap gap-2">
          {ideas.map((idea) => (
            <button key={idea} onClick={() => startPlan(idea)} className="min-h-11 rounded-full bg-ink/65 px-4 font-semibold text-white transition-colors hover:bg-ink">
              {idea}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
