"use client";

import { useEffect, useState } from "react";
import { HiOutlineSearch } from "react-icons/hi";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import DestinationCard from "@/components/cards/DestinationCard";

const CATEGORIES = ["All", "Cultural", "Nature", "Romantic", "Urban", "Tropical", "Historical", "Adventure"];

export default function ExplorePage() {
  const [category, setCategory] = useState("All");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchInput), 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const { data: destinations = [], isLoading } = useQuery({
    queryKey: ["destinations", category, debouncedSearch],
    queryFn: async () => {
      const params = {};
      if (category !== "All") params.category = category;
      if (debouncedSearch) params.search = debouncedSearch;

      const res = await api.get("/destinations", { params });
      return res.data.data.destinations;
    },
  });

  const clearFilters = () => {
    setCategory("All");
    setSearchInput("");
    setDebouncedSearch("");
  };

  return (
    <>
      <div className="sunset -mt-22 pt-22 text-night">
        <div className="wrap py-14 sm:py-20">
          <h1 className="text-5xl font-extrabold sm:text-6xl">Pick your next place</h1>
          <label className="relative mt-8 block max-w-2xl">
            <span className="sr-only">Search destinations</span>
            <HiOutlineSearch className="absolute left-5 top-1/2 size-6 -translate-y-1/2 text-coral" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="h-16 w-full rounded-2xl bg-surface pl-14 pr-5 text-lg font-semibold text-ink shadow-lift outline-none placeholder:text-muted focus:ring-3 focus:ring-lagoon"
              placeholder="Search a city, country or landmark"
            />
          </label>
        </div>
      </div>

      <div className="wrap py-10 lg:pb-24">
        <div className="hide-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 py-1" role="group" aria-label="Filter by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`min-h-11 whitespace-nowrap rounded-full px-5 font-semibold transition-colors ${
                category === cat ? "bg-strong text-white" : "bg-mist text-ink hover:bg-lagoon-tint"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading destinations">
            {Array.from({ length: 6 }, (_, i) => <div key={i} className="h-96 animate-pulse rounded-2xl bg-mist" />)}
          </div>
        ) : destinations.length === 0 ? (
          <div className="rounded-2xl bg-mist px-6 py-20 text-center">
            <h2 className="text-2xl font-bold">No destinations match that</h2>
            <p className="mb-6 mt-2 text-soft">Try a different word or category.</p>
            <button onClick={clearFilters} className="btn btn-primary">Clear filters</button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((dest) => <DestinationCard key={dest._id} dest={dest} />)}
          </div>
        )}
      </div>
    </>
  );
}
