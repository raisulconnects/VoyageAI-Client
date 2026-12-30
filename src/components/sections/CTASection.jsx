"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { unsplash } from "@/lib/ui";

export default function CTASection() {
  const section = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={section} className="relative isolate overflow-hidden bg-ink">
      <motion.div key={reduced ? "still" : "moving"} style={reduced ? undefined : { y }} className="absolute -inset-y-[14%] inset-x-0 -z-10">
        <Image src={unsplash("photo-1516426122078-c23e76319801", 2000)} alt="Safari truck on the Serengeti plain at sunset" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink/85 to-ink/20" />
      <div className="wrap py-28 lg:py-40">
        <h2 className="max-w-2xl text-5xl font-extrabold leading-[1.05] text-white sm:text-6xl">Where are you going next?</h2>
        <p className="mt-5 max-w-md text-lg text-white">Create a free account and plan your first trip today.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/register" className="btn btn-sun min-h-13 px-7 text-lg">Create account</Link>
          <Link href="/explore" className="btn btn-secondary min-h-13 px-7 text-lg">Explore destinations</Link>
        </div>
      </div>
    </section>
  );
}
