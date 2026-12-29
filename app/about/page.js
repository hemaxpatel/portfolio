"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { achievements, certificationBadges } from "@/data/about";

// Counter component for animating numbers
const AnimatedCounter = ({ end, suffix, textColor, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 },
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <div ref={counterRef} className={`text-5xl font-bold ${textColor}`}>
      {count}
      {suffix}
    </div>
  );
};

const About = () => {
  const router = useRouter();
  return (
    <div className="relative z-10 w-full min-h-screen overflow-hidden">
      {/* Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-8 pt-40 pb-20 space-y-24">
        {/* About Me Section */}
        <section id="about-me" className="space-y-6">
          <h1 className="inline-block text-4xl font-bold bg-linear-to-r from-blue-400 via-cyan-500 to-teal-600 bg-clip-text text-transparent">
            About Me
          </h1>
          <div className="p-6 rounded-2xl backdrop-blur-xl bg-linear-to-br from-white/5 to-white/0 border border-white/10 space-y-4">
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm <strong className="text-cyan-400">Hemax Patel</strong>, a
              builder and problem solver at heart. I work end to end — from the
              database up to the interface — and I'm currently expanding into{" "}
              <strong className="text-white">DevOps and cloud</strong>. I care
              less about chasing every new framework and more about shipping
              things people actually use.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              <strong className="text-white">PANKH</strong>, an event and club
              management platform I built, now runs for over{" "}
              <strong className="text-white">1,000 students and faculty</strong>{" "}
              at my college — that's the kind of real-world impact I aim for
              with everything I build. I keep my problem-solving sharp on{" "}
              <strong className="text-white">LeetCode and HackerRank</strong>,
              and I'd rather build a working prototype than talk theory —
              practical, execution-first is how I like to operate.
            </p>
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="space-y-6">
          <h2 className="inline-block text-4xl font-bold bg-linear-to-r from-yellow-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
            Achievements & Stats
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {achievements.map((achievement, index) => (
              <a
                key={index}
                href={achievement.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative p-8 rounded-2xl backdrop-blur-xl bg-linear-to-br ${achievement.color} border ${achievement.borderColor} shadow-xl transition-all duration-500 hover:scale-105 overflow-hidden cursor-pointer`}
              >
                {/* Animated background */}
                <div className="absolute inset-0 bg-linear-to-br from-white/5 via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                  {/* Animated Stat Number - Large and Bold */}
                  <AnimatedCounter
                    end={achievement.stat}
                    suffix={achievement.suffix}
                    textColor={achievement.textColor}
                  />

                  {/* Title */}
                  <div className="text-base font-semibold text-gray-200 group-hover:text-white transition-colors duration-300">
                    {achievement.title}
                  </div>

                  {/* Description */}
                  <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                    {achievement.description}
                  </div>

                  {/* View hint */}
                  <div className="text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Click to view →
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certifications" className="space-y-6">
          <h2 className="inline-block text-4xl font-bold bg-linear-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            Certifications and Badges
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {certificationBadges.map((cert, index) => (
              <a
                key={index}
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col items-center justify-center p-6 rounded-2xl backdrop-blur-xl bg-linear-to-br from-white/10 via-white/5 to-transparent border border-white/20 shadow-xl transition-all duration-500 hover:scale-105 hover:border-white/30 overflow-hidden cursor-pointer"
              >

                <div className="relative z-10">
                  <img
                    src={cert.image}
                    alt={`${cert.name} certification badge earned by Hemax Patel`}
                    className="w-full h-auto object-contain drop-shadow-sm"
                  />
                  <p className="text-sm text-gray-300 text-center mt-4 group-hover:text-white transition-colors duration-300">
                    {cert.name}
                  </p>
                  <p className="text-xs text-gray-400 text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Click to verify →
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <div className="flex justify-center">
          <button
            onClick={() => router.push("/")}
            className="group px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full font-semibold border border-white/20 hover:border-white/40 shadow-sm transition-all duration-300 hover:scale-105 backdrop-blur-sm"
          >
            <span className="flex items-center gap-2">
              Home
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
