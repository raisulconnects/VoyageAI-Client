"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { useAuth } from "@/context/AuthContext";
import Logo from "@/components/common/Logo";
import Avatar from "@/components/common/Avatar";
import { appNavigation } from "./navigation";

const publicLinks = [
  { name: "Explore", href: "/explore" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white">
      <nav className="wrap flex h-18 items-center justify-between" aria-label="Main">
        <Logo />

        <div className="hidden items-center gap-1 md:flex">
          {desktopLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`rounded-xl px-4 py-2.5 font-semibold transition-colors hover:bg-mist ${pathname === link.href ? "text-coral" : "text-ink"}`}
            >
              {link.name}
            </Link>
          ))}
          {!loading && (user ? (
            <>
              <button onClick={handleLogout} className="rounded-xl px-4 py-2.5 font-semibold text-muted transition-colors hover:bg-mist hover:text-ink">
                Sign out
              </button>
              <Link href="/profile" aria-label="Your profile" className="ml-2 rounded-full">
                <Avatar user={user} />
              </Link>
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-xl px-4 py-2.5 font-semibold text-ink transition-colors hover:bg-mist">Sign in</Link>
              <Link href="/register" className="btn btn-primary ml-2">Create account</Link>
            </>
          ))}
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="flex size-11 items-center justify-center rounded-xl text-ink hover:bg-mist md:hidden"
        >
          {isOpen ? <HiOutlineX className="size-6" /> : <HiOutlineMenu className="size-6" />}
        </button>
      </nav>

      {isOpen && (
        <div className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-white px-4 pb-10 pt-4 md:hidden">
          {mobileLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={close}
              className={`flex min-h-12 items-center rounded-xl px-4 text-lg font-semibold ${pathname === link.href ? "bg-coral-tint text-coral-deep" : "text-ink"}`}
            >
              {link.name}
            </Link>
          ))}
          <div className="mt-4 grid gap-3 border-t border-line pt-6">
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
    </header>
  );
}
