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
import { Space_Grotesk } from "next/font/google";
import astronautImg from "@/public/astronaut.png";
import { roles } from "@/data/home";
import StarField from "@/components/layout/StarField";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const EASE = [0.16, 1, 0.3, 1]; // smooth "expo-out" feel used across every entrance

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
      {/* Deep-space base — sits over the global starfield */}
      <div className="absolute inset-0 bg-linear-to-b from-[#020308] via-[#04060e] to-[#08080d]" />

      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <StarField mouseX={mx} mouseY={my} />
      </motion.div>

      {/* Foreground — cinematic, centered, moves/fades on scroll for a layered exit */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-12 sm:pb-16"
      >
        {/* Poster stack: filled name (z-0) → big astronaut (z-10) → outlined name (z-20) */}
        <div className="relative w-full h-96 sm:h-108 md:h-120 lg:h-128 xl:h-144 flex items-center justify-center">
          {/* Layer 1: Solid filled name behind astronaut */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
            className={`${spaceGrotesk.className} relative z-0 text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-[1.02] tracking-normal whitespace-nowrap select-none`}
          >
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
            <span className="sr-only">
              {roles.join(" · ")} — Full Stack Developer specializing in React,
              Next.js, Node.js, and .NET Core
            </span>
          </motion.h1>

          {/* Layer 2: Big astronaut, mouse-tilted in real 3D, floating in front of solid name */}
          <motion.div
            initial={{ opacity: 0, scale: 1.06 }}
            animate={mounted ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, ease: EASE }}
            className="absolute inset-x-0 bottom-0 mx-auto z-10 h-full aspect-2/3 pointer-events-none select-none"
            style={{
              perspective: "1000px",
              maskImage:
                "linear-gradient(to bottom, black 72%, transparent 98%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 72%, transparent 98%)",
            }}
          >
            <motion.div
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-full h-full flex items-center justify-center"
            >
              <Image
                src={astronautImg}
                alt="Astronaut floating in deep space"
                width={1024}
                height={1536}
                priority
                className="w-full h-full object-contain drop-shadow-[0_16px_32px_rgba(0,0,0,0.55)]"
              />
            </motion.div>
          </motion.div>

          {/* Layer 3: Outlined name border in front of astronaut */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, y: 16 }}
            animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
            className={`${spaceGrotesk.className} absolute z-20 mix-blend-screen text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-[1.02] tracking-normal whitespace-nowrap pointer-events-none select-none`}
          >
            <span
              style={{
                color: "#000000",
                WebkitTextFillColor: "#000000",
                WebkitTextStroke: "3px rgba(255, 255, 255, 0.78)",
                paintOrder: "stroke fill",
              }}
            >
              Hemax{" "}
            </span>
            <span
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #22d3ee 0%, #3b82f6 50%, #a855f7 100%)",
                backgroundSize: "100% auto",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "#000000",
                WebkitTextFillColor: "#000000",
                WebkitTextStroke: "3px transparent",
                paintOrder: "stroke fill",
              }}
            >
              Patel
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          className="relative z-30 -mt-4 sm:-mt-6 h-8 flex items-center justify-center font-mono text-base md:text-lg text-cyan-300"
        >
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
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
          className="relative z-30 mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="https://drive.google.com/drive/folders/1BN19cZinHWzRGpyarn03PJ4Pv9PYBBM0?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 overflow-hidden px-6 py-3 bg-linear-to-r from-cyan-500 to-blue-600 text-white rounded-full shadow-sm shadow-blue-500/10 hover:scale-105 transition-transform duration-500 ease-out font-medium"
          >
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

        @media (prefers-reduced-motion: reduce) {
          .shooting-star,
          .animate-bounce {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
