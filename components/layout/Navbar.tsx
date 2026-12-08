"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Terminal, Box } from "lucide-react";
import { ThemeToggle } from "../ui/ThemeToggle";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/track";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Active section highlighting
      const sections = navLinks.map(link => link.href.substring(1));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && el.getBoundingClientRect().top <= 100) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "py-4 bg-bg/80 backdrop-blur-xl border-b border-border shadow-lg"
          : "py-6 bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="#home"
          className="flex items-center gap-2 group"
          onClick={() => setIsOpen(false)}
        >
          <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-white shadow-lg shadow-accent/20 group-hover:scale-110 transition-transform">
            <Terminal className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-syne font-bold tracking-tight text-text leading-none">
              JOHN EDEH
            </span>
            <span className="text-[10px] font-mono text-muted uppercase tracking-widest mt-1">
              DevOps & Full-Stack
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={cn(
                    "text-sm font-syne font-bold uppercase tracking-widest transition-all relative py-2",
                    activeSection === link.href.substring(1)
                      ? "text-accent"
                      : "text-muted hover:text-text"
                  )}
                >
                  {link.name}
                  {activeSection === link.href.substring(1) && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent rounded-full"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/websites"
            className="text-sm font-syne font-bold uppercase tracking-widest text-accent hover:text-accent-hover transition-colors"
          >
            Websites
          </Link>
          <Link
            href="/"
            onClick={() => trackEvent("view_switch", { to: "3d" })}
            className="flex items-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-xs font-mono font-bold uppercase tracking-wider text-black transition-colors hover:bg-accent-hover"
          >
            <Box className="h-4 w-4" />
            Enter 3D
          </Link>
          <div className="h-6 w-px bg-border" />
          <ThemeToggle />
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <Link
            href="/"
            onClick={() => trackEvent("view_switch", { to: "3d" })}
            className="flex items-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-[11px] font-mono font-bold uppercase tracking-wider text-black"
          >
            <Box className="h-4 w-4" />
            3D
          </Link>
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg bg-surface border border-border text-text"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface border-b border-border overflow-hidden"
          >
            <ul className="container mx-auto px-4 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "text-xl font-syne font-bold uppercase tracking-widest flex items-center justify-between",
                      activeSection === link.href.substring(1)
                        ? "text-accent"
                        : "text-text"
                    )}
                  >
                    {link.name}
                    {activeSection === link.href.substring(1) && (
                      <div className="w-2 h-2 rounded-full bg-accent" />
                    )}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/websites"
                  onClick={() => setIsOpen(false)}
                  className="text-xl font-syne font-bold uppercase tracking-widest text-accent"
                >
                  Websites
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
