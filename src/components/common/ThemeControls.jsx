"use client";

import { HiOutlineDesktopComputer, HiOutlineMoon, HiOutlineSun } from "react-icons/hi";
import { setThemeChoice, toggleTheme, useThemeChoice } from "@/lib/theme";

export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark mode"
      className="flex size-11 flex-shrink-0 items-center justify-center rounded-full text-ink transition-colors hover:bg-lagoon-tint"
    >
      <HiOutlineMoon className="size-5 dark:hidden" />
      <HiOutlineSun className="hidden size-5 text-sun dark:block" />
    </button>
  );
}

const choices = [
  { value: "light", label: "Light", icon: HiOutlineSun },
  { value: "dark", label: "Dark", icon: HiOutlineMoon },
  { value: "system", label: "System", icon: HiOutlineDesktopComputer },
];

export function ThemeChoice() {
  const choice = useThemeChoice();
  return (
    <div role="radiogroup" aria-label="Appearance" className="grid grid-cols-3 gap-1 rounded-2xl bg-mist p-1">
      {choices.map(({ value, label, icon: Icon }) => (
        <label
          key={value}
          className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-3 font-semibold text-soft transition-colors hover:text-ink has-checked:bg-strong has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-lagoon"
        >
          <input type="radio" name="theme" value={value} checked={choice === value} onChange={() => setThemeChoice(value)} className="sr-only" />
          <Icon className="size-5" /> {label}
        </label>
      ))}
    </div>
  );
}
