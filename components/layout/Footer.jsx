"use client";

import React from "react";
import Link from "next/link";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  // { name: "Projects", href: "/#projects" },
  { name: "Contact", href: "/contact" },
];

const Footer = () => {
  return (
    <footer className="relative bg-black text-white overflow-hidden">
      {/* Horizon glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-24 bg-gradient-to-b from-cyan-500/10 to-transparent blur-2xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-8 py-8 flex flex-col items-center gap-5">
        <Link
          href="/"
          className="text-3xl font-mono font-bold flex items-center hover:scale-105 transition-transform duration-300"
        >
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            &lt;
          </span>
          <span className="text-white mx-1">HP</span>
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            /&gt;
          </span>
        </Link>

        <nav className="flex items-center gap-6 text-sm text-gray-400">
          {quickLinks.map((link, idx) => (
            <React.Fragment key={link.name}>
              <Link
                href={link.href}
                className="hover:text-white transition-colors duration-300"
              >
                {link.name}
              </Link>
              {idx < quickLinks.length - 1 && (
                <span className="text-gray-700">•</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <p className="text-sm text-gray-500">© 2026 Hemax Patel</p>
      </div>
    </footer>
  );
};

export default Footer;