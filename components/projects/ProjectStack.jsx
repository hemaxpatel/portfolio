"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

// Angles fitted to the reference screenshot (fixed, no cursor movement)
const STACK_TRANSFORM =
  "perspective(2400px) rotateX(-18deg) rotateY(43.5deg) rotateZ(-3deg)";

const CYCLE_MS = 3500; // how long each screenshot stays on a card

/* One card's slideshow: cross-fades through the project's screenshots */
function CardImage({ project, index }) {
  const imgs = project.images?.length ? project.images : [project.thumbnail];
  const [i, setI] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (imgs.length < 2 || reduceMotion) return;
    let interval;
    // staggered start so cards don't all change at once
    const start = setTimeout(
      () => {
        setI((v) => (v + 1) % imgs.length);
        interval = setInterval(
          () => setI((v) => (v + 1) % imgs.length),
          CYCLE_MS,
        );
      },
      1200 + index * 600,
    );
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [imgs.length, index, reduceMotion]);

  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={i}
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      >
        <Image
          src={imgs[i]}
          alt={`${project.name} - screenshot ${i + 1}`}
          fill
          sizes="(min-width: 768px) 30vw, 60vw"
          className="object-cover"
        />
      </motion.div>
    </AnimatePresence>
  );
}

export default function ProjectStack({ projects }) {
  // active = card currently hovered/tapped (null = none)
  const [active, setActive] = useState(null);
  const pointerType = useRef("mouse");

  const n = projects.length;
  const mid = (n - 1) / 2;

  return (
    <div className="w-full">
      {/* --u = scene scale, --g = card spacing, --h = scene height (in --u units).
          Mobile: bigger scale + tighter spacing. md+: wide spacing. */}
      <div
        onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
        className="relative w-full [--u:min(2.3vw,18px)] [--g:5] [--h:23] md:[--u:min(1.6vw,18px)] md:[--g:9.6] md:[--h:31]"
        style={{ height: "calc(var(--u) * (var(--h) + 2))" }}
      >
        {/* 3D stage */}
        <div
          className="absolute left-1/2 h-0 w-0"
          style={{
            top: "calc(50% + var(--u))",
            transform: STACK_TRANSFORM,
            transformStyle: "preserve-3d",
          }}
        >
          {projects.map((p, i) => {
            const isActive = i === active;
            const dimmed = active !== null && !isActive;
            const z = mid - i; // project 0 = front card
            return (
              <Link
                key={p.id}
                href={`/projects/${p.id}`}
                aria-label={`${p.name} — ${p.tagline}`}
                onPointerDown={(e) => {
                  pointerType.current = e.pointerType;
                }}
                onPointerEnter={(e) =>
                  e.pointerType === "mouse" && setActive(i)
                }
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                onClick={(e) => {
                  // touch: first tap previews the card, second tap opens it
                  if (pointerType.current !== "mouse" && !isActive) {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
                className={`absolute left-0 top-0 block overflow-hidden rounded-xl md:rounded-2xl border border-white/15 transition-all duration-500 ease-out ${
                  dimmed ? "brightness-[0.6]" : "brightness-100"
                }`}
                style={{
                  width: "calc(var(--u) * 24)",
                  height: "calc(var(--u) * 13.5)",
                  marginLeft: "calc(var(--u) * -12)",
                  marginTop: "calc(var(--u) * -6.75)",
                  transform: `translate3d(0, calc(var(--u) * ${isActive ? -2 : 0}), calc(var(--u) * var(--g) * ${z}))`,
                }}
              >
                <CardImage project={p} index={i} />

                {/* Dark tint over the screenshot while hovered */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-black/75 transition-opacity duration-500 ease-out ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Name + tagline, shown on the card itself */}
                <div
                  className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-[8%] text-center transition-all duration-500 ease-out ${
                    isActive
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-2"
                  }`}
                >
                  <h3
                    className="font-semibold text-white leading-tight"
                    style={{ fontSize: "max(14px, calc(var(--u) * 1.6))" }}
                  >
                    {p.name}
                  </h3>
                  <p
                    className="mt-1 text-gray-300 line-clamp-2"
                    style={{ fontSize: "max(10px, calc(var(--u) * 0.95))" }}
                  >
                    {p.tagline}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <p className="md:hidden mt-2 text-xs text-gray-500">
        Tap a card to preview it, tap again to open
      </p>
    </div>
  );
}
