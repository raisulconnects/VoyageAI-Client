"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/common/Logo";
import { appNavigation } from "./navigation";

const groups = [
  { title: "Plan", links: [["Explore destinations", "/explore"], ["AI planner", "/ai-planner"], ["AI chat", "/ai-chat"]] },
  { title: "VoyageAI", links: [["About", "/about"], ["Contact", "/contact"]] },
  { title: "Legal", links: [["Privacy policy", "/privacy"], ["Terms of service", "/terms"]] },
];

export default function Footer() {
  const pathname = usePathname();
  const inApp = appNavigation.some(({ href }) => pathname === href || pathname.startsWith(`${href}/`));
  if (inApp || pathname === "/login" || pathname === "/register") return null;

  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-10 py-16 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Logo className="text-white" />
          <p className="mt-4 max-w-xs text-white/75">Day-by-day trip plans, built around your budget and your pace.</p>
        </div>
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="text-lg font-bold">{group.title}</h3>
            <ul className="mt-2">
              {group.links.map(([name, href]) => (
                <li key={href}>
                  <Link href={href} className="inline-flex min-h-11 items-center text-white/75 underline-offset-4 hover:text-white hover:underline">{name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap border-t border-white/15 py-6 text-sm text-white/70">
        &copy; {new Date().getFullYear()} VoyageAI. All rights reserved.
      </div>
    </footer>
  );
}
