"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from "framer-motion";
import { ChevronDown, Download, ArrowRight } from "lucide-react";
import astronautImg from "@/public/astronaut.png";
import { roles } from "@/data/home";

const EASE = [0.16, 1, 0.3, 1]; // smooth "expo-out" feel used across every entrance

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
 * Ambient deep-space starfield. Density scales with viewport so it reads as
 * rich as the rest of the site's particle field. The vanishing point is
 * lerped toward the cursor each frame (not snapped) for a genuinely smooth,
 * weighted parallax instead of a jumpy one.
 */
function StarField({ mouseX, mouseY }) {
  const canvasRef = useRef(null);
  const starsRef = useRef([]);
  const rafRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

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

      const targetCx = width / 2 + (mouseX.get() || 0) * 50;
      const targetCy = height / 2 + (mouseY.get() || 0) * 50;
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
  }, [reducedMotion, mouseX, mouseY]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

export default function Hero() {
  const sectionRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(
    useTransform(my, (v) => v * -12),
    {
      stiffness: 60,
      damping: 16,
      mass: 0.6,
    },
  );
  const rotateY = useSpring(
    useTransform(mx, (v) => v * 12),
    {
      stiffness: 60,
      damping: 16,
      mass: 0.6,
    },
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(
      () => setRoleIndex((i) => (i + 1) % roles.length),
      2200,
    );
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const resetMouse = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetMouse}
      className="relative w-full min-h-screen overflow-hidden"
    >
      {/* Base of deep space */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020308] via-[#04060e] to-[#08080d]" />

      {/* Ambient nebula, brand-aligned cyan / blue / purple, drifting slowly */}
      <motion.div
        className="absolute -top-40 -left-32 w-[34rem] h-[34rem] rounded-full bg-cyan-500/10 blur-[130px]"
        animate={{ x: [0, 30, 0], y: [0, 24, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -right-40 w-[30rem] h-[30rem] rounded-full bg-purple-600/10 blur-[130px]"
        animate={{ x: [0, -24, 0], y: [0, 20, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Depth starfield, drifts slower than content on scroll */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <StarField mouseX={mx} mouseY={my} />
      </motion.div>

      {/* Occasional shooting stars */}
      <span className="shooting-star absolute top-[18%] left-[65%] w-16 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
      <span
        className="shooting-star absolute top-[60%] left-[80%] w-12 h-px bg-gradient-to-r from-transparent via-white to-transparent"
        style={{ animationDelay: "3.6s" }}
      />

      {/* Foreground — cinematic, centered, moves/fades on scroll for a layered exit */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 sm:pt-24 pb-14 gap-5 sm:gap-7"
      >
        {/* Astronaut, mouse-tilted in real 3D, floating */}
        <motion.div
          initial={{ opacity: 0, scale: 1.06 }}
          animate={mounted ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: EASE }}
          className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96"
          style={{ perspective: "1000px" }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400/20 via-blue-500/10 to-purple-600/20 blur-2xl" />
          <div className="halo-spin absolute inset-3 rounded-full border border-cyan-300/20" />

          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <Image
              src={astronautImg}
              alt="Astronaut floating in deep space"
              width={500}
              height={500}
              priority
              className="w-[85%] h-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
            />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
        >
          <p className="text-lg sm:text-xl text-white/70 mb-1">
            <motion.span
              className="inline-block mr-1.5 origin-[70%_70%]"
              animate={{ rotate: [0, 18, -12, 18, -4, 10, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                repeatDelay: 2,
                ease: "easeInOut",
              }}
            >
              👋
            </motion.span>
            Hello! I&apos;m
          </p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.02] tracking-tight">
            <span className="text-white/90">Hemax </span>
            <span
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #22d3ee 0%, #3b82f6 50%, #a855f7 100%)",
                backgroundSize: "100% auto",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                WebkitTextFillColor: "transparent",
              }}
            >
              Patel
            </span>
            {/* <span
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #a855f7 0%, #3b82f6 50%, #22d3ee 100%)",
                backgroundSize: "100% auto",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                WebkitTextFillColor: "transparent",
              }}
            >
              Hemax{" "}
            </span>
            <span className="text-white/90">Patel</span> */}
            <p className="sr-only">
              {roles.join(" · ")} — Full Stack Developer specializing in React,
              Next.js, Node.js, and .NET Core
            </p>
          </h1>

          <div className="h-8 flex items-center justify-center font-mono text-base md:text-lg text-cyan-300 mt-3">
            <span className="text-white/30 mr-2">&gt;</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={roles[roleIndex]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="https://drive.google.com/drive/folders/1BN19cZinHWzRGpyarn03PJ4Pv9PYBBM0?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 overflow-hidden px-6 py-3 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white rounded-full shadow-lg shadow-blue-500/20 hover:scale-105 transition-transform duration-500 ease-out font-medium"
          >
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12" />
            <Download className="w-4 h-4 relative" />
            <span className="relative">Resume</span>
          </a>
          <a
            href="/#projects"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white hover:bg-white/10 hover:border-white/40 transition-all duration-500 ease-out font-medium"
          >
            Projects
            <ArrowRight className="w-4 h-4 transition-transform duration-500 ease-out group-hover:translate-x-1" />
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
        className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-gray-400 z-20"
      >
        <span className="text-[11px] tracking-[0.3em] uppercase font-mono">
          Scroll
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </motion.div>

      <style jsx>{`
        @keyframes shooting-star {
          0% {
            transform: translate(0, 0) rotate(-40deg);
            opacity: 0;
          }
          8% {
            opacity: 1;
          }
          22% {
            transform: translate(-180px, 130px) rotate(-40deg);
            opacity: 0;
          }
          100% {
            transform: translate(-180px, 130px) rotate(-40deg);
            opacity: 0;
          }
        }
        .shooting-star {
          animation: shooting-star 5.5s ease-in infinite;
        }

        .halo-spin {
          animation: halo-spin 42s linear infinite;
        }
        @keyframes halo-spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .shooting-star,
          .halo-spin,
          .animate-bounce {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
