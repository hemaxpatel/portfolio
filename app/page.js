"use client";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

import { customImages } from "@/data/home";
import Hero from "@/components/sections/Hero";
import Timeline from "@/components/sections/Timeline";
import ProjectsSection from "@/components/sections/ProjectsSection";
import RocketFlyer from "@/components/layout/RocketFlyer";
import Snowfall from "react-snowfall";

// Dynamically import components with SSR disabled to prevent hydration errors
const Particles = dynamic(() => import("@/components/ui/particles"), {
  ssr: false,
});
const IconCloud = dynamic(() => import("@/components/ui/icon-cloud"), {
  ssr: false,
});

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // particles
  // const { resolvedTheme } = useTheme();
  // const [color, setColor] = useState("#ffffff");

  // useEffect(() => {
  //   setColor(resolvedTheme === "dark" ? "#ffffff" : "#000000");
  // }, [resolvedTheme]);

  return (
    <>
      <div className="relative w-full flex flex-col items-center justify-start overflow-hidden bg-foreground md:shadow-xl min-h-screen">
        {/* Snowfall effect */}
        {/* <Snowfall color="white" snowflakeCount={200} /> */}

        {/* Rocket: flies from Timeline (page end) straight up to page start, loops */}
        <RocketFlyer />

        {/* particles bg*/}
        {isMounted && (
          <Particles
            className="absolute inset-0 z-0"
            quantity={500}
            ease={80}
            color={"#ffffff"}
            refresh
          />
        )}

        {/* Hero section */}
        <Hero />

        {/* Skill Planet */}
        <div className="mt-10 text-center z-10">
          <h2 className="inline-block text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-linear-to-r from-indigo-400 via-purple-500 to-pink-500">
            Skill Planet
          </h2>
          <p className="text-gray-300 mt-2 text-sm md:text-base italic">
            Technologies orbiting my brain
          </p>
        </div>
        <IconCloud customImages={customImages} />

        {/* Projects */}
        <div
          id="projects"
          className="my-20 z-10 px-4 w-full max-w-6xl justify-center text-center"
        >
          <h2 className="inline-block p-4 text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-linear-to-r from-yellow-400 via-orange-500 to-pink-500">
            Projects
          </h2>
          <ProjectsSection />
        </div>

        {/* My Journey */}
        <div className="mt-20 z-10 px-4 md:px-10 w-full max-w-5xl">
          <div className="text-center">
            <h2 className="inline-block p-4 text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-linear-to-r from-sky-400 via-blue-500 to-purple-500 ">
              My Journey
            </h2>
          </div>

          <Timeline />
        </div>

        {/* Social Nebula */}
        {/* <Social /> */}
      </div>
    </>
  );
}
