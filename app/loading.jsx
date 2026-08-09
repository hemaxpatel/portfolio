"use client";

import React from "react";
import { Rocket } from "lucide-react";

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black relative overflow-hidden">
      <div className="relative w-40 h-40 flex items-center justify-center">
        {/* Single rotating unit: rocket + its own fading thrust trail */}
        <div className="absolute inset-0 animate-[spin_1.6s_linear_infinite]">
          {/* Trail sits immediately behind the rocket, nothing painted ahead of it */}
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,transparent_270deg,#f97316_300deg,#facc15_360deg)] p-[3px]">
            <div className="w-full h-full rounded-full bg-black" />
          </div>

          {/* Rocket fixed at the top — right where the trail ends brightest */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2">
            <Rocket className="w-9 h-9 text-white rotate-45 drop-shadow-[0_0_10px_rgba(250,204,21,0.9)]" />
          </div>
        </div>

        {/* Center core */}
        <div className="w-3 h-3 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 shadow-[0_0_12px_rgba(250,204,21,0.8)]" />
      </div>

      <p className="mt-8 text-lg text-yellow-300 font-medium tracking-wide text-center">
        Launching<span className="animate-pulse">...</span>
      </p>
    </div>
  );
};

export default Loading;