import Link from "next/link";

export default function Logo({ className = "text-ink" }) {
  return (
    <Link href="/" className={`font-display text-2xl font-extrabold tracking-tight ${className}`}>
      Voyage<span className="ml-0.5 rounded-lg bg-sun px-1.5 py-0.5 text-night">AI</span>
    </Link>
  );
}
