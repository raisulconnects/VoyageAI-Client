"use client";

import { motion } from "framer-motion";
import TripCard from "@/components/cards/TripCard";
import { HiOutlineSearch } from "react-icons/hi";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { useState } from "react";
import Link from "next/link";

export default function SavedTripsPage() {
  const [search, setSearch] = useState("");

  const { data: savedTrips = [], isLoading } = useQuery({
    queryKey: ["savedTrips"],
    queryFn: async () => {
      const res = await api.get("/trips/saved");
      return res.data.data;
    }
  });

  const filteredTrips = savedTrips.filter(trip => 
    trip.title.toLowerCase().includes(search.toLowerCase()) || 
    trip.destination.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Saved Trips</h1>
          <p className="text-muted mt-1">The trips you&apos;ve marked with a heart.</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <HiOutlineSearch className="h-5 w-5 text-lagoon" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search trips"
            className="field !pl-11"
            placeholder="Search saved trips..."
          />
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="spinner"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTrips.map((trip, idx) => (
            <motion.div
              key={trip._id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <TripCard trip={trip} />
            </motion.div>
          ))}
        </div>
      )}

      {!isLoading && filteredTrips.length === 0 && (
        <div className="text-center py-20">
                    <h3 className="text-xl font-medium text-ink mb-2">No saved trips here</h3>
          <p className="text-muted">Tap the heart on any trip to keep it here.</p>
          <Link href="/my-trips" className="btn btn-primary mt-6">Go to My Trips</Link>
        </div>
      )}
    </div>
  );
}
