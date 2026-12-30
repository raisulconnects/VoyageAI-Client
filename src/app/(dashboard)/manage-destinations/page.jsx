"use client";

import { motion } from "framer-motion";
import { HiOutlineSearch, HiOutlinePencilAlt, HiOutlineTrash, HiOutlineEye } from "react-icons/hi";
import Link from "next/link";
import PlaceImage from "@/components/common/PlaceImage";
import { STATUS_STYLES } from "@/lib/ui";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { useState } from "react";
import { toast } from "sonner";

export default function ManageDestinationsPage() {
  const [search, setSearch] = useState("");

  const { data: trips = [], isLoading, refetch } = useQuery({
    queryKey: ["manageTrips"],
    queryFn: async () => {
      const res = await api.get("/trips");
      return res.data.data;
    }
  });

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this trip?")) {
      try {
        await api.delete(`/trips/${id}`);
        toast.success("Trip deleted successfully");
        refetch();
      } catch (err) {
        toast.error("Failed to delete trip");
      }
    }
  };

  const filteredTrips = trips.filter(t => 
    t.title.toLowerCase().includes(search.toLowerCase()) || 
    t.destination.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Manage Destinations</h1>
          <p className="text-muted mt-1">View, edit, or remove your planned destinations.</p>
        </div>
        <Link 
          href="/add-destination"
          className="btn btn-primary"
        >
          Add New
        </Link>
      </div>

      <div className="card overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-line flex items-center justify-between">
          <div className="relative w-full max-w-sm">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <HiOutlineSearch className="h-5 w-5 text-lagoon" />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search trips"
            className="field !pl-11"
              placeholder="Search destinations..."
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-soft">
            <thead className="text-xs bg-mist text-muted border-b border-line">
              <tr>
                <th scope="col" className="px-4 py-4 sm:px-6 font-medium">Destination</th>
                <th scope="col" className="hidden px-4 py-4 sm:px-6 font-medium sm:table-cell">Status</th>
                <th scope="col" className="hidden px-4 py-4 sm:px-6 font-medium md:table-cell">Date added</th>
                <th scope="col" className="px-4 py-4 sm:px-6 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {isLoading ? (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-muted">
                    Loading trips...
                  </td>
                </tr>
              ) : filteredTrips.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-muted">
                    No trips found.
                  </td>
                </tr>
              ) : (
                filteredTrips.map((dest, idx) => (
                  <motion.tr 
                    key={dest._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.1 }}
                    className="hover:bg-mist transition-colors group"
                  >
                    <td className="px-4 py-4 sm:px-6">
                      <div className="flex items-center space-x-4">
                        <div className="relative h-14 w-14 rounded-lg overflow-hidden flex-shrink-0 border border-line bg-mist flex items-center justify-center">
                          <PlaceImage src={dest.coverImage} alt="" sizes="56px" />
                        </div>
                        <div>
                          <div className="font-semibold text-ink group-hover:text-coral transition-colors">{dest.title}</div>
                          <div className="text-xs text-muted">{dest.destination}</div>
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-4 py-4 sm:px-6 sm:table-cell">
                      <span className={`chip ${STATUS_STYLES[dest.status] || STATUS_STYLES.Planning}`}>
                        {dest.status || 'Planning'}
                      </span>
                    </td>
                    <td className="hidden px-4 py-4 sm:px-6 text-muted md:table-cell">
                      {new Date(dest.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-4 sm:px-6 text-right">
                      <div className="flex items-center justify-end space-x-1">
                        <Link href={`/dashboard/trips/${dest._id}`} className="inline-flex size-11 items-center justify-center text-muted hover:text-ink hover:bg-mist rounded-md transition-colors" title="View Details" aria-label={`View Details: ${dest.title}`}>
                          <HiOutlineEye className="h-5 w-5" />
                        </Link>
                        <Link href={`/dashboard/trips/${dest._id}/edit`} className="inline-flex size-11 items-center justify-center text-muted hover:text-coral hover:bg-coral-tint rounded-md transition-colors" title="Edit" aria-label={`Edit: ${dest.title}`}>
                          <HiOutlinePencilAlt className="h-5 w-5" />
                        </Link>
                        <button onClick={() => handleDelete(dest._id)} className="inline-flex size-11 items-center justify-center text-muted hover:text-coral-deep hover:bg-red-400/10 rounded-md transition-colors" title="Delete" aria-label={`Delete: ${dest.title}`}>
                          <HiOutlineTrash className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Footer */}
        <div className="p-4 border-t border-line text-sm text-muted">
          <div>Showing {filteredTrips.length} {filteredTrips.length === 1 ? 'entry' : 'entries'}</div>
        </div>
      </div>
    </div>
  );
}
