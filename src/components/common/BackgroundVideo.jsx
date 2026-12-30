"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HiPause, HiPlay } from "react-icons/hi";
import useMediaQuery from "@/hooks/useMediaQuery";

// Silent looping video behind a section. `name` maps to /public/videos/<name>.mp4,
// <name>-small.mp4 (phones) and <name>.jpg (first frame, shown until the video plays).
// Children are drawn over the video and under the pause button.
export default function BackgroundVideo({ name, alt, preload = false, buttonClassName = "bottom-4 right-4", children }) {
  const frame = useRef(null);
  const video = useRef(null);
  const [src, setSrc] = useState(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const allowMotion = useMediaQuery("(prefers-reduced-motion: no-preference)");

  useEffect(() => {
    if (!allowMotion || navigator.connection?.saveData) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) {
        const small = window.matchMedia("(max-width: 767px)").matches;
        setSrc((current) => current || `/videos/${name}${small ? "-small" : ""}.mp4`);
      }
    });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, [allowMotion, name]);

  useEffect(() => {
    if (!src || !video.current) return;
    if (visible && !paused) video.current.play().catch(() => {}); // autoplay blocked: the still stays
    else video.current.pause();
  }, [src, visible, paused]);

  const showVideo = allowMotion && src;

  return (
    <>
      <div ref={frame} className="absolute inset-0 -z-10 overflow-hidden bg-ink">
        <Image src={`/videos/${name}.jpg`} alt={alt} fill preload={preload} sizes="100vw" className="object-cover" />
        {showVideo && (
          <video
            ref={video}
            src={src}
            muted
            loop
            playsInline
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setPlaying(true)}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
          />
        )}
        {children}
      </div>
      {showVideo && playing && (
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play background video" : "Pause background video"}
          className={`absolute z-10 flex size-11 items-center justify-center rounded-full bg-ink/65 text-white transition-colors hover:bg-ink ${buttonClassName}`}
        >
          {paused ? <HiPlay className="size-5" /> : <HiPause className="size-5" />}
        </button>
      )}
    </>
  );
}
