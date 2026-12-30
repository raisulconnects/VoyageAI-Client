"use client";

import { useState } from "react";
import Image from "next/image";
import { HiOutlinePhotograph } from "react-icons/hi";

// Photo that fills its parent, with a tidy panel when the URL is missing or broken.
export default function PlaceImage({ src, alt, className = "", ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || failedSrc === src) {
    return (
      <span className="absolute inset-0 flex items-center justify-center bg-lagoon text-white/70">
        <HiOutlinePhotograph className="size-10" aria-hidden="true" />
      </span>
    );
  }

  return <Image src={src} alt={alt} fill onError={() => setFailedSrc(src)} className={`object-cover ${className}`} {...props} />;
}
