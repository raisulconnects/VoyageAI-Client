"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { useAuth } from "@/context/AuthContext";
import Logo from "@/components/common/Logo";
import { ThemeToggle } from "@/components/common/ThemeControls";
import UserMenu from "./UserMenu";
import { appNavigation } from "./navigation";

const publicLinks = [
  { name: "Explore", href: "/explore" },
  { name: "About", href: "/about" },
];

function onScroll(callback) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

// A pill that floats over the page and gets narrower once you scroll.
// Pages start 5.5rem down (see layout.js); full-bleed pages pull themselves up under it with -mt-22.
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const scrolled = useSyncExternalStore(onScroll, () => window.scrollY > 60, () => false);
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const close = () => setIsOpen(false);

  const handleLogout = async () => {
    close();
    await logout();
    router.push("/");
  };

  const desktopLinks = user ? [...publicLinks, { name: "Dashboard", href: "/dashboard" }] : publicLinks;
  const mobileLinks = user ? [...publicLinks, ...appNavigation] : publicLinks;

  return (
    <motion.header layoutRoot className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={`pointer-events-auto mx-auto rounded-[1.875rem] border border-line/70 shadow-lift backdrop-blur-xl transition-[max-width] duration-300 ease-out ${
          scrolled ? "max-w-4xl" : "max-w-7xl"
        } ${isOpen ? "bg-surface" : "bg-surface/88"}`}
      >
        <nav className="flex h-15 items-center justify-between gap-3 pl-5 pr-2" aria-label="Main">
          <Logo />

          <div className="hidden items-center gap-1 md:flex">
            {desktopLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative isolate flex min-h-11 items-center rounded-full px-4 font-semibold transition-colors ${isActive ? "text-lagoon-deep" : "text-ink hover:text-coral"}`}
                >
                  {isActive && <motion.span layoutId="nav-active" transition={{ duration: 0.25 }} className="absolute inset-0 -z-10 rounded-full bg-lagoon-tint" />}
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <div className="hidden items-center gap-1 md:flex">
              {!loading && (user ? (
                <UserMenu user={user} onLogout={handleLogout} />
              ) : (
                <>
                  <Link href="/login" className="flex min-h-11 items-center rounded-full px-4 font-semibold text-ink transition-colors hover:text-coral">Sign in</Link>
                  <Link href="/register" className="btn btn-primary !rounded-full">Create account</Link>
                </>
              ))}
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className="flex size-11 items-center justify-center rounded-full text-ink hover:bg-lagoon-tint md:hidden"
            >
              {isOpen ? <HiOutlineX className="size-6" /> : <HiOutlineMenu className="size-6" />}
            </button>
          </div>
        </nav>

        {isOpen && (
          <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-line px-3 pb-4 pt-3 md:hidden">
            {mobileLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={close}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`flex min-h-12 items-center rounded-2xl px-4 text-lg font-semibold ${pathname === link.href ? "bg-lagoon-tint text-lagoon-deep" : "text-ink"}`}
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-3 grid gap-3 border-t border-line pt-4">
              {user ? (
                <button onClick={handleLogout} className="btn btn-secondary">Sign out</button>
              ) : (
                <>
                  <Link href="/register" onClick={close} className="btn btn-primary">Create account</Link>
                  <Link href="/login" onClick={close} className="btn btn-secondary">Sign in</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </motion.header>
  );
}
