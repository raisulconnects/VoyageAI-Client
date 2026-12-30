"use client";

import { useSyncExternalStore } from "react";
import { DARK, KEY } from "./theme-script";

const CHANGED = "voyageai:theme-change";

function getChoice() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "light" || saved === "dark" ? saved : "system";
  } catch {
    return "system";
  }
}

const getTheme = () => document.documentElement.dataset.theme;

function apply(choice) {
  const dark = choice === "system" ? window.matchMedia(DARK).matches : choice === "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  window.dispatchEvent(new Event(CHANGED));
}

export function setThemeChoice(choice) {
  try {
    if (choice === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, choice);
  } catch {
    // Storage is blocked: the choice lasts until the page is reloaded.
  }
  apply(choice);
}

export const toggleTheme = () => setThemeChoice(getTheme() === "dark" ? "light" : "dark");

function subscribe(onChange) {
  const mq = window.matchMedia(DARK);
  const onDevice = () => getChoice() === "system" && apply("system");
  const onStorage = (e) => (e.key === KEY || e.key === null) && apply(getChoice()); // another tab
  window.addEventListener(CHANGED, onChange);
  window.addEventListener("storage", onStorage);
  mq.addEventListener("change", onDevice);
  return () => {
    window.removeEventListener(CHANGED, onChange);
    window.removeEventListener("storage", onStorage);
    mq.removeEventListener("change", onDevice);
  };
}

export const useTheme = () => useSyncExternalStore(subscribe, getTheme, () => "light");
export const useThemeChoice = () => useSyncExternalStore(subscribe, getChoice, () => "system");
