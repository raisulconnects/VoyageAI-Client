"use client";

import { useEffect, useRef, useState } from "react";
import { HiChevronDown, HiOutlineLogout } from "react-icons/hi";
import Avatar from "@/components/common/Avatar";

export default function UserMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const button = useRef(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => !root.current.contains(e.target) && setOpen(false);
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative" onBlur={(e) => e.relatedTarget && !root.current.contains(e.relatedTarget) && close()}>
      <button
        ref={button}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Your account"
        className="flex min-h-11 items-center gap-1 rounded-full pr-2 text-ink transition-colors hover:bg-lagoon-tint"
      >
        <Avatar user={user} />
        <HiChevronDown className={`size-5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-4 w-64 rounded-2xl border border-line bg-surface p-2 shadow-lift">
          <div className="mb-2 border-b border-line px-3 pb-3 pt-2">
            <p className="truncate font-bold text-ink">{user.name}</p>
            <p className="truncate text-sm text-muted">{user.email}</p>
          </div>
          <button type="button" onClick={() => { close(); onLogout(); }} className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 font-semibold text-ink transition-colors hover:bg-mist"><HiOutlineLogout className="size-5 text-coral" /> Sign out</button>
        </div>
      )}
    </div>
  );
}
