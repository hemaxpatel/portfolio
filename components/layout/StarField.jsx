"use client";
import { useEffect, useRef, useState } from "react";
import { useMotionValue, useSpring } from "framer-motion";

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
 * Ambient deep-space starfield — stars fly toward the viewer with a
 * mouse-steered vanishing point. Originally lived only inside Hero.jsx,
 * scoped to mouse movement within the hero section. This version is
 * self-contained: if you don't pass mouseX/mouseY props, it tracks the
 * mouse across the whole window itself, so it can be dropped into any
 * page as a full-page background, not just the hero.
 *
 * Usage:
 *   <StarField />                          // whole-page background, tracks window mouse
 *   <StarField mouseX={mx} mouseY={my} />   // Hero's original usage, section-scoped tracking
 */
export default function StarField({ mouseX, mouseY, className = "" }) {
  const canvasRef = useRef(null);
  const starsRef = useRef([]);
  const rafRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  // Fallback window-level mouse tracking, only used when the caller
  // doesn't supply its own mouseX/mouseY motion values.
  const internalMx = useMotionValue(0);
  const internalMy = useMotionValue(0);
  const smoothMx = useSpring(internalMx, { stiffness: 60, damping: 16, mass: 0.6 });
  const smoothMy = useSpring(internalMy, { stiffness: 60, damping: 16, mass: 0.6 });

  const mx = mouseX ?? smoothMx;
  const my = mouseY ?? smoothMy;

  useEffect(() => {
    if (mouseX || mouseY) return; // caller is driving mouse position itself
    const handleMove = (e) => {
      internalMx.set(e.clientX / window.innerWidth - 0.5);
      internalMy.set(e.clientY / window.innerHeight - 0.5);
    };
    const handleLeave = () => {
      internalMx.set(0);
      internalMy.set(0);
    };
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY, internalMx, internalMy]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let curCx = 0;
    let curCy = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      curCx = width / 2;
      curCy = height / 2;

      const density = Math.min(
        2200,
        Math.max(800, Math.floor((width * height) / 500)),
      );
      starsRef.current = Array.from({ length: density }, () => ({
        x: (Math.random() - 0.5) * 2,
        y: (Math.random() - 0.5) * 2,
        z: Math.random(),
        hue: Math.random() > 0.8 ? "165,230,255" : "255,255,255",
      }));
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const targetCx = width / 2 + (mx.get() || 0) * 50;
      const targetCy = height / 2 + (my.get() || 0) * 50;
      curCx += (targetCx - curCx) * 0.05;
      curCy += (targetCy - curCy) * 0.05;

      const focal = width * 0.85;

      for (const star of starsRef.current) {
        if (!reducedMotion) {
          star.z -= 0.0016;
          if (star.z <= 0.02) {
            star.x = (Math.random() - 0.5) * 2;
            star.y = (Math.random() - 0.5) * 2;
            star.z = 1;
          }
        }
        const sx = curCx + (star.x * focal) / star.z;
        const sy = curCy + (star.y * focal) / star.z;
        if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20)
          continue;
        const depth = 1 - star.z;
        const size = Math.max(depth * 2.2, 0.35);
        const opacity = Math.min(1, depth * 1.4);
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.hue},${opacity})`;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [reducedMotion, mx, my]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
    />
  );
}