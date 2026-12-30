"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import TripCard from "@/components/cards/TripCard";
import { HiOutlinePlus } from "react-icons/hi";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

export default function MyTripsPage() {
  const [filter, setFilter] = useState("All");

  const { data: trips = [], isLoading } = useQuery({
    queryKey: ["trips"],
    queryFn: async () => {
      const res = await api.get("/trips");
      return res.data.data;
    }
  });

  const filteredTrips = filter === "All" 
    ? trips 
    : trips.filter(trip => trip.status === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-title">My Trips</h1>
          <p className="text-muted mt-1">Everything you&apos;re planning, and everywhere you&apos;ve been.</p>
        </div>
        <Link 
          href="/add-destination"
          className="btn btn-primary"
        >
          <HiOutlinePlus className="mr-2 h-5 w-5" />
          New Trip
        </Link>
      </div>

      {/* Filters */}
      <div>
        <div className="flex overflow-x-auto hide-scrollbar gap-2 py-1">
          {["All", "Upcoming", "Planning", "Completed"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              aria-pressed={filter === status}
              className={`min-h-11 whitespace-nowrap rounded-full px-5 font-semibold transition-colors ${
                filter === status ? "bg-strong text-white" : "bg-surface text-ink hover:bg-lagoon-tint"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="spinner"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTrips.map((trip, idx) => (
            <motion.div
              key={trip._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <TripCard trip={trip} />
            </motion.div>
          ))}
        </div>
      )}

      {!isLoading && filteredTrips.length === 0 && (
        <div className="text-center py-20">
                    <h3 className="text-xl font-medium text-ink mb-2">No trips found</h3>
          <p className="text-muted">Try changing your filters or create a new trip.</p>
        </div>
      )}
    </div>
  );
}
