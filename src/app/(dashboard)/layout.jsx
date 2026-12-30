"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Sidebar from "@/components/layout/Sidebar";

export default function DashboardLayout({ children }) {
  const { user, loading, authError, retry } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user && !authError) {
      router.replace("/login");
    }
  }, [user, loading, authError, router]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="spinner" role="status" aria-label="Loading" />
      </div>
    );
  }

  if (authError) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center p-4">
        <div role="alert" className="card w-full max-w-md p-8 text-center">
          <h1 className="text-2xl font-bold">We can&apos;t reach VoyageAI right now</h1>
          <p className="mt-2 text-soft">Check your connection, or try again in a moment.</p>
          <button onClick={retry} className="btn btn-primary mt-6">Try again</button>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="-mt-22 flex app-bg min-h-screen pt-22">
      <Sidebar />
      <div className="min-w-0 flex-1 p-4 pb-28 sm:p-6 sm:pb-28 md:pb-10 lg:px-10 lg:pt-6">
        <div className="mx-auto w-full max-w-7xl">{children}</div>
      </div>
    </div>
  );
}
