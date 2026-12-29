"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

/**
 * Fixed-position rocket that flies from the bottom of the viewport to the
 * top, fades out, resets, and loops forever. Sits above page content but
 * below the navbar (z-30 vs navbar's z-50), and never blocks clicks.
 *
 * Drop the animated file at /public/rocket.webp — any animated .webp
 * or .gif works, just update the src below to match the filename.
 */
export default function RocketFlyer() {
  const reducedMotion = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted || reducedMotion) return null;

  return (
    <motion.img
      src="/rocket.webp"
      alt=""
      aria-hidden="true"
      className="pointer-events-none absolute left-4 md:left-10 z-20 w-16 md:w-32 select-none -rotate-45"
      initial={{ top: "102%", opacity: 0 }}
      animate={{
        top: ["102%", "96%", "4%", "-2%"],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 16,
        ease: "linear",
        times: [0, 0.05, 0.95, 1],
        repeat: Infinity,
        repeatDelay: 1.5,
      }}
    />
  );
}
