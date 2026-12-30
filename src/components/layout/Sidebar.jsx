"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Avatar from "@/components/common/Avatar";
import { appNavigation } from "./navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();

  return (
    <>
      <aside className="sticky top-22 ml-4 hidden h-[calc(100dvh-6.5rem)] w-64 flex-shrink-0 flex-col rounded-3xl border border-line bg-surface md:flex">
        <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Your account">
          {appNavigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-xl px-4 font-semibold transition-colors ${
                  isActive ? "bg-strong text-white" : "text-soft hover:bg-mist hover:text-ink"
                }`}
              >
                <item.icon className={`size-5 flex-shrink-0 ${isActive ? "text-sun" : "text-lagoon"}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>
        {user && (
          <Link href="/profile" className="m-3 flex items-center gap-3 rounded-xl bg-mist p-3 transition-colors hover:bg-lagoon-tint">
            <Avatar user={user} />
            <span className="min-w-0">
              <span className="block truncate font-semibold text-ink">{user.name}</span>
              <span className="block truncate text-sm text-muted">{user.plan ? `${user.plan} plan` : user.email}</span>
            </span>
          </Link>
        )}
      </aside>

      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden" aria-label="Quick access">
        {appNavigation.slice(0, 4).map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-semibold ${isActive ? "text-coral" : "text-muted"}`}
            >
              <item.icon className="size-6" />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
