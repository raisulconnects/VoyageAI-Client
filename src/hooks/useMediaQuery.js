"use client";

import { useCallback, useSyncExternalStore } from "react";

// False on the server and during hydration, then follows the media query.
export default function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    [query]
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}

// Screens with enough room for sections that pin while you scroll.
export const PINNED_QUERY =
  "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

// Use this rather than framer-motion's useReducedMotion, which breaks hydration in server-rendered pages.
export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");
