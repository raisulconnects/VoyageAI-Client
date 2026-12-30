import Image from "next/image";
import { getInitials } from "@/lib/ui";

export default function Avatar({ user, src = user?.avatarUrl, className = "size-10 text-sm" }) {
  return (
    <span className={`relative flex flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-lagoon font-bold text-white ${className}`}>
      {src ? <Image src={src} alt="" fill sizes="96px" className="object-cover" /> : getInitials(user?.name)}
    </span>
  );
}
