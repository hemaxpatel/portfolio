"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    // { name: "Projects", href: "/#projects" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.split("#")[0]) && href !== "/#projects";
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setShowNavbar(currentScrollY < lastScrollY || currentScrollY < 80);
      setScrolled(currentScrollY > 20);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <div
      className={`fixed top-0 w-full z-50 flex justify-center transition-transform duration-300 ${
        showNavbar ? "translate-y-0" : "-translate-y-[150%]"
      }`}
    >
      {/* Dimming backdrop behind the open mobile menu */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <nav
        className={`relative z-50 mt-4 w-[95%] max-w-6xl border transition-all duration-300 bg-black/40 backdrop-blur-xl border-white/10 shadow-lg shadow-black/20 ${
          isOpen ? "rounded-3xl" : "rounded-full"
        } ${!scrolled ? "lg:bg-transparent lg:border-transparent lg:shadow-none" : ""}`}
      >
        <div className="px-6 py-3 flex justify-between items-center text-white">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center hover:scale-105 transition-transform duration-300"
          >
            <div className="text-3xl font-mono font-bold flex items-center">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                &lt;
              </span>
              <span className="text-white mx-1">HP</span>
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                /&gt;
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-base font-medium transition-all duration-200 ${
                    active
                      ? "bg-white/10 text-white"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span
                    className={
                      active
                        ? "bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
                        : ""
                    }
                  >
                    {link.name}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Hamburger Icon */}
          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="lg:hidden border-t border-white/10 px-4 pt-3 pb-4 space-y-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`block px-4 py-2.5 rounded-xl text-base font-medium transition-colors duration-200 ${
                    active
                      ? "bg-white/10 text-white"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span
                    className={
                      active
                        ? "bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
                        : ""
                    }
                  >
                    {link.name}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </div>
  );
}
