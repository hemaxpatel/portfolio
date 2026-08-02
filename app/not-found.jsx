"use client";

import Link from "next/link";
import Particles from "@/components/ui/particles";

export default function NotFound() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen w-full bg-foreground text-white text-center px-6 overflow-hidden">
      {/* particles bg */}
      <Particles
        className="absolute inset-0 z-0"
        quantity={400}
        ease={80}
        color={"#ffffff"}
        refresh
      />

      <div className="relative z-10 flex flex-col items-center space-y-6">
        {/* Radar screen searching for a signal */}
        <div className="relative w-60 h-60 flex items-center justify-center mb-2">
          {/* Grid rings */}
          <div className="absolute inset-0 rounded-full border border-green-400/15" />
          <div className="absolute inset-7 rounded-full border border-green-400/15" />
          <div className="absolute inset-[3.5rem] rounded-full border border-green-400/15" />

          {/* Crosshair */}
          <div className="absolute w-full h-px bg-green-400/10" />
          <div className="absolute h-full w-px bg-green-400/10" />

          {/* Rotating sweep beam — now green */}
          <div className="absolute inset-0 rounded-full overflow-hidden animate-[spin_3s_linear_infinite]">
            <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(74,222,128,0.4)_0deg,transparent_50deg,transparent_360deg)]" />
          </div>

          {/* Ping blips, no returns */}
          <span className="absolute top-9 left-14 w-1.5 h-1.5 rounded-full bg-green-400/60 animate-pulse" />
          <span
            className="absolute bottom-12 right-9 w-1 h-1 rounded-full bg-green-400/40 animate-pulse"
            style={{ animationDelay: "0.6s" }}
          />
          <span
            className="absolute top-16 right-10 w-1 h-1 rounded-full bg-green-400/30 animate-pulse"
            style={{ animationDelay: "1.2s" }}
          />

          {/* Center dot — green glow */}
          <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
        </div>

        <span className="text-sm font-mono tracking-[0.3em] text-red-400/60 uppercase">
          Transmission Error
        </span>

        {/* Glitch-style 404 */}
        <h1 className="relative text-8xl font-extrabold leading-none">
          <span
            aria-hidden="true"
            className="absolute inset-0 text-cyan-400/70 -translate-x-1"
          >
            404
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 text-rose-400/70 translate-x-1"
          >
            404
          </span>
          <span className="relative text-white">404</span>
        </h1>

        <p className="text-2xl md:text-3xl font-semibold text-gray-200">
          No Signal
        </p>

        <p className="text-lg md:text-xl text-gray-400 italic max-w-md">
          Try a coordinate that actually exists.
        </p>

        <Link
          href="/"
          className="group inline-block mt-2 px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full font-semibold border border-white/20 hover:border-white/40 shadow-lg hover:shadow-white/10 transition-all duration-300 hover:scale-105 backdrop-blur-xl"
        >
          <span className="flex items-center gap-2">
            Fly back Home
          </span>
        </Link>
      </div>
    </div>
  );
}
