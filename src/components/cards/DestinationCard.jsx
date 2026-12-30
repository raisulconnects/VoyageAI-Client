import Link from "next/link";
import { HiStar } from "react-icons/hi";
import PlaceImage from "@/components/common/PlaceImage";
import { CATEGORY_STYLES } from "@/lib/ui";

export default function DestinationCard({ dest, className = "h-96", sizes = "(max-width: 768px) 100vw, 33vw" }) {
  return (
    <Link href={`/destinations/${dest._id}`} className={`group relative block overflow-hidden rounded-2xl bg-ink ${className}`}>
      <PlaceImage src={dest.image} alt={dest.name} sizes={sizes} className="transition-transform duration-500 group-hover:scale-103" />
      <span className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/25 via-50% to-transparent" />
      <span className="absolute inset-x-4 top-4 flex items-center justify-between">
        <span className={`chip ${CATEGORY_STYLES[dest.category] || CATEGORY_STYLES.Urban}`}>{dest.category}</span>
        <span className="chip bg-surface text-ink"><HiStar className="size-4 text-[#e09a00]" />{dest.rating}</span>
      </span>
      <span className="absolute inset-x-5 bottom-5 text-white">
        <span className="block font-display text-2xl font-bold leading-tight tracking-tight">{dest.name}</span>
        <span className="mt-1.5 line-clamp-2 block text-white/90">{dest.description}</span>
      </span>
    </Link>
  );
}
