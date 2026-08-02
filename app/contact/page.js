"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Satellite } from "lucide-react";
import Particles from "@/components/ui/particles";
import ContactForm from "@/components/contact/ContactForm";
import { contactInfo } from "@/data/contact";
import { socialLinks } from "@/data/social";

const otherChannels = socialLinks.filter(
  (link) => !["Email", "GitHub", "LinkedIn"].includes(link.label)
);

const Contact = () => {
  const router = useRouter();

  return (
    <div className="relative w-full min-h-screen bg-foreground overflow-hidden">
      {/* Particles Background */}
      <Particles
        className="absolute inset-0 z-0"
        quantity={300}
        ease={80}
        color={"#ffffff"}
        refresh
      />

      {/* Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-8 pt-40 pb-20 space-y-16">
        {/* Header */}
        <section className="text-center space-y-6">
          {/* Radar / signal icon */}
          <div className="relative inline-flex items-center justify-center w-24 h-24 mx-auto mb-2">
            <span className="absolute w-16 h-16 rounded-full border border-cyan-400/40 animate-radar-ping" />
            <span
              className="absolute w-16 h-16 rounded-full border border-purple-400/30 animate-radar-ping"
              style={{ animationDelay: "1.2s" }}
            />
            <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-400/40 flex items-center justify-center backdrop-blur-sm">
              <Satellite className="w-6 h-6 text-cyan-300" />
            </div>
          </div>
          <br />

          <h2 className="inline-block text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-500 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
            Let's Connect
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            Got a project, an opportunity, or just want to say hi? Drop a
            message below and I'll get back to you as soon as I can.
          </p>
        </section>

        {/* Contact Info + Form */}
        <section className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left: Contact cards */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              {contactInfo.map((info, idx) => (
                <a
                  key={idx}
                  href={info.href}
                  target={info.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className={`group flex items-center gap-4 p-4 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-300 ${info.hoverBorder}`}
                >
                  <div
                    className={`w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 transition-colors duration-300 ${info.hoverBg}`}
                  >
                    <info.icon className={`w-5 h-5 ${info.color}`} />
                  </div>

                  <div className="min-w-0">
                    <div className="text-sm text-gray-500">{info.label}</div>
                    <div
                      className={`text-white font-medium truncate transition-colors duration-300 ${info.hoverText}`}
                    >
                      {info.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Divider */}
            <div className="h-px w-full bg-gradient-to-r from-white/10 via-white/5 to-transparent" />

            {/* Socials */}
            <div>
              <p className="text-gray-400 mb-4">Find me elsewhere</p>
              <div className="flex flex-wrap gap-4">
                {otherChannels.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    aria-label={link.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white transition-all duration-300 hover:scale-110 hover:border-white/30 ${link.hoverColor}`}
                  >
                    <link.icon className="w-6 h-6" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </section>

        <div className="flex justify-center">
          <button
            onClick={() => router.push("/")}
            className="group px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full font-semibold border border-white/20 hover:border-white/40 shadow-lg hover:shadow-white/10 transition-all duration-300 hover:scale-105 backdrop-blur-xl"
          >
            <span className="flex items-center gap-2">
              {/* <span className="group-hover:-translate-x-1 transition-transform duration-300">
                ←
              </span> */}
              Home
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
