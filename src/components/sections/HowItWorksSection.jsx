"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import useMediaQuery, { PINNED_QUERY } from "@/hooks/useMediaQuery";
import { unsplash } from "@/lib/ui";

const request = [
  ["Where", "Kyoto, Japan"],
  ["How long", "3 days"],
  ["Budget", "$1,200"],
  ["Style", "Food and temples"],
];

const plan = [
  { day: 1, title: "Arrive and wander Gion", text: "Hanamikoji walk, dinner in Pontocho", dot: "bg-coral text-white" },
  { day: 2, title: "Shrines before the crowds", text: "Fushimi Inari at sunrise, Nishiki Market", dot: "bg-sun text-night" },
  { day: 3, title: "Bamboo and river", text: "Arashiyama grove, boat on the Hozu", dot: "bg-lagoon text-white" },
];

const steps = [
  {
    title: "Say where and how",
    text: "Destination, number of days, budget and travel style. Add requests like vegetarian food or no early starts.",
    tone: "bg-coral text-white",
    photo: "photo-1545569341-9eb8b30979d9",
    visual: (
      <dl className="divide-y divide-line">
        {request.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 last:pb-0 sm:py-3.5">
            <dt className="text-muted">{label}</dt>
            <dd className="text-right font-bold sm:text-lg">{value}</dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    title: "Read your day-by-day plan",
    text: "Each day gets a title and a list of activities you can follow in order.",
    tone: "bg-sun text-night",
    photo: "photo-1493976040374-85c8e12f0c0e",
    visual: (
      <ol className="space-y-4">
        {plan.map((day) => (
          <li key={day.day} className="flex gap-4">
            <span className={`flex size-10 flex-shrink-0 items-center justify-center rounded-xl font-display font-bold ${day.dot}`}>{day.day}</span>
            <div>
              <p className="font-bold sm:text-lg">{day.title}</p>
              <p className="text-soft">{day.text}</p>
            </div>
          </li>
        ))}
      </ol>
    ),
  },
  {
    title: "Ask for changes",
    text: "Type “make day 2 slower” or “add a food market” and the plan updates.",
    tone: "bg-lagoon-deep text-white dark:bg-lagoon",
    photo: "photo-1528360983277-13d401cdc186",
    visual: (
      <div className="space-y-4">
        <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-strong px-4 py-3 text-white">Add a ramen stop on day 3</p>
        <div className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-mist px-4 py-3">
          <p className="font-bold">Day 3: Bamboo and river</p>
          <p className="text-soft">Arashiyama grove, ramen lunch, boat on the Hozu</p>
        </div>
      </div>
    ),
  },
];

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

// Where card i sits when the scroll is at p (0 = first card, 2 = last): it slides up
// tilted, lands flat, then tips back and shrinks as later cards land on it.
// Adapted from "Scroll Stacking Cards" by kedhareswer: https://21st.dev/@kedhareswer/components/tilt-stack-scroll
function pose(p, i) {
  const enter = i === 0 ? 1 : 1 - Math.pow(1 - clamp(p - (i - 1), 0, 1), 3);
  const depth = clamp(p - i, 0, 3);
  return {
    y: (1 - enter) * 130 - depth * 3.2,
    scale: (1 - depth * 0.07) * (0.9 + 0.1 * enter),
    rotateX: (1 - enter) * 22 - depth * 9,
    rotateZ: (1 - enter) * (i % 2 ? 5 : -5),
    shade: Math.min(depth, 2) * 0.34,
  };
}

function StepCard({ step, index, progress, pinned }) {
  const at = (key) => (v) => pose(v * (steps.length - 1), index)[key];
  const y = useTransform(progress, (v) => `${at("y")(v)}%`);
  const scale = useTransform(progress, at("scale"));
  const rotateX = useTransform(progress, at("rotateX"));
  const rotateZ = useTransform(progress, at("rotateZ"));
  const shade = useTransform(progress, at("shade"));

  return (
    <motion.li
      style={pinned ? { y, scale, rotateX, rotateZ, transformPerspective: 1400, originY: 0 } : undefined}
      className={`grid overflow-hidden rounded-3xl shadow-lift lg:grid-cols-2 ${step.tone} ${
        pinned ? "absolute inset-0" : "motion-safe:[@media(min-height:720px)]:sticky motion-safe:[@media(min-height:720px)]:top-24"
      }`}
    >
      <div className="flex flex-col justify-between gap-5 p-6 sm:p-10">
        <span className="font-display text-6xl font-extrabold leading-none sm:text-8xl">{index + 1}</span>
        <div>
          <h3 className="text-3xl font-bold sm:text-4xl">{step.title}</h3>
          <p className="mt-3 max-w-md text-lg">{step.text}</p>
        </div>
      </div>
      <div className="relative isolate flex items-center justify-center p-5 sm:p-10">
        <Image src={unsplash(step.photo, 1200)} alt="" fill sizes="(max-width: 1023px) 100vw, 40rem" className="-z-10 object-cover" />
        <div className="w-full max-w-md rounded-2xl bg-surface p-5 text-ink shadow-lift sm:p-7">{step.visual}</div>
      </div>
      {pinned && <motion.span style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-ink" />}
    </motion.li>
  );
}

export default function HowItWorksSection() {
  const track = useRef(null);
  const pinned = useMediaQuery(PINNED_QUERY);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  return (
    <section ref={track} className={`relative bg-lagoon-tint dark:bg-mist ${pinned ? "h-[260svh]" : ""}`}>
      <div className={pinned ? "sticky top-0 flex h-svh flex-col overflow-clip pb-10 pt-28" : "py-20"}>
        <h2 className="wrap text-4xl font-bold sm:text-5xl">From a place name to a plan you can follow</h2>
        <div className={`wrap mt-10 ${pinned ? "min-h-0 flex-1" : ""}`}>
          <ol className={pinned ? "relative h-full max-h-[34rem]" : "space-y-6"}>
            {steps.map((step, i) => (
              <StepCard key={`${step.title}-${pinned}`} step={step} index={i} progress={scrollYProgress} pinned={pinned} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
