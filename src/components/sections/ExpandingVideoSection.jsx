"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import BackgroundVideo from "@/components/common/BackgroundVideo";

// A framed video that grows to fill the screen as you scroll.
// Adapted from "Smooth Scroll Hero" by ishamsu: https://21st.dev/@ishamsu/components/smooth-scroll-hero
export default function ExpandingVideoSection() {
  const track = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 72px", "end end"] });

  const insetY = useTransform(scrollYProgress, [0, 0.7], [16, 0]);
  const insetX = useTransform(scrollYProgress, [0, 0.7], [24, 0]);
  const radius = useTransform(scrollYProgress, [0, 0.7], [32, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.7], [1.25, 1]);
  const clipPath = useMotionTemplate`inset(${insetY}% ${insetX}% round ${radius}px)`;
  const textOpacity = useTransform(scrollYProgress, [0.5, 0.75], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.5, 0.75], [40, 0]);

  return (
    <section ref={track} className="relative h-[200svh] motion-reduce:h-auto">
      <motion.div
        key={reduced ? "still" : "moving"} // remount so scroll-driven styles do not linger
        style={reduced ? undefined : { clipPath }}
        className="sticky top-18 isolate flex h-[calc(100svh-4.5rem)] items-center justify-center overflow-hidden motion-reduce:relative motion-reduce:top-0"
      >
        <motion.div style={reduced ? undefined : { scale }} className="absolute inset-0 -z-10">
          <BackgroundVideo name="world" alt="Turquoise lagoon with forested islands and limestone peaks" buttonClassName="bottom-6 right-6">
            <motion.div style={reduced ? undefined : { opacity: textOpacity }} className="absolute inset-0 bg-ink/45" />
          </BackgroundVideo>
        </motion.div>
        <motion.div style={reduced ? undefined : { opacity: textOpacity, y: textY }} className="wrap relative text-center text-white">
          <h2 className="mx-auto max-w-4xl text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
            Beaches, temples, castles, open road
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg sm:text-xl">
            Tell VoyageAI what you love and it plans the days around it.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
