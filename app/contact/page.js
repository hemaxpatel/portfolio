"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Satellite, CalendarClock, X } from "lucide-react";
import Particles from "@/components/ui/particles";
import ContactForm from "@/components/contact/ContactForm";
import { contactInfo } from "@/data/contact";
import { socialLinks } from "@/data/social";

const otherChannels = socialLinks.filter(
  (link) => !["Email", "GitHub", "LinkedIn"].includes(link.label),
);

const CALENDLY_URL = "https://calendly.com/hemax-work/30min";

const Contact = () => {
  const router = useRouter();

  const [showBooking, setShowBooking] = useState(false);

  useEffect(() => {
    if (!showBooking) return;
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, [showBooking]);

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

        {/* Book a Call CTA */}
        <section className="relative">
          <div className="relative rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 md:p-10 overflow-hidden">
            {/* soft ambient glow */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />

            <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h3 className="text-xl md:text-2xl font-semibold text-white mb-2">
                  Prefer to talk it through?
                </h3>
                <p className="text-gray-400 max-w-md">
                  Book a free 30-minute call and let's discuss your project,
                  idea, or opportunity directly — no forms, just a conversation.
                </p>
              </div>

              <button
                onClick={() => setShowBooking(true)}
                className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm text-white font-medium overflow-hidden transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/[0.06] hover:shadow-lg hover:shadow-cyan-500/10 shrink-0"
              >
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/0 via-blue-400/0 to-purple-400/0 group-hover:from-cyan-400/10 group-hover:via-blue-400/10 group-hover:to-purple-400/10 transition-all duration-500" />
                <CalendarClock className="w-4 h-4 relative text-cyan-300 group-hover:text-cyan-200 transition-colors duration-300" />
                <span className="relative">Book a Call</span>
              </button>
            </div>
          </div>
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
                  className={`group flex items-center gap-4 p-4 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md hover:bg-white/[0.06] transition-all duration-300 ${info.hoverBorder}`}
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
                    className={`w-12 h-12 rounded-full bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center text-white transition-all duration-300 hover:scale-110 hover:border-white/30 ${link.hoverColor}`}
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
      {/* Booking modal */}
      <AnimatePresence>
        {showBooking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
            onClick={() => setShowBooking(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md overflow-hidden"
            >
              <button
                onClick={() => setShowBooking(false)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                aria-label="Close booking dialog"
              >
                <X className="w-4 h-4" />
              </button>
              <div
                className="calendly-inline-widget"
                data-url={CALENDLY_URL}
                style={{ minWidth: "320px", height: "650px" }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Contact;
