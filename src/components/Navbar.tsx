"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Download, Menu, X, Briefcase } from "lucide-react";
import { navLinks as allLinks } from "@/data/portfolio";
import { MPLandscapeLogo } from "./MPLogo";

const navLinks = allLinks.filter(link =>
  ["#home", "#about", "#skills", "#experience", "#projects"].includes(link.href)
);

export default function Navbar({ onOpenResume }: { onOpenResume: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isLight, setIsLight] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const sections = allLinks.map((l) => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 140) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.classList.toggle("dark", !next);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3.5 bg-[var(--nav-bg)] backdrop-blur-xl border-b border-primary/20 "
          : "py-4 bg-transparent"
      }`}
    >
      <div className="page-width flex items-center justify-between gap-4">
        <a href="#home" aria-label="Mayank Pandey Home" className="shrink-0">
          <MPLandscapeLogo />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-2.5 py-2 text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-colors ${
                  isActive ? "text-[var(--text)]" : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navUnderline"
                    className="absolute left-2 right-2 -bottom-0.5 h-0.5 rounded-lg solid"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <button
            onClick={toggleTheme}
            aria-label="Toggle Dark or Light Mode"
            className="p-2.5 rounded-lg glass-card hover:border-primary/50 transition-colors cursor-pointer shrink-0"
          >
            {isLight ? <Moon className="w-5 h-5 text-primary" /> : <Sun className="w-5 h-5 text-primary" />}
          </button>

          <a
            href="/resume/Mayank_Pandey_Resume.pdf"
            download="Mayank_Pandey_Resume.pdf"
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap glass-card hover:border-primary/60 transition-all cursor-pointer shrink-0"
          >
            <Download className="w-4 h-4 text-primary" />
            Resume
          </a>

          <a
            href="#contact"
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap solid hover:opacity-90 transition-all shrink-0"
          >
            <Briefcase className="w-4 h-4" />
            Let?s talk
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2 rounded-lg glass-card md:hidden cursor-pointer"
          >
            {isLight ? <Moon className="w-4 h-4 text-primary" /> : <Sun className="w-4 h-4 text-primary" />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu" aria-expanded={mobileOpen}
            className="p-2 rounded-lg glass-card cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[var(--nav-bg)] backdrop-blur-xl border-b border-primary/20 overflow-hidden"
          >
            <div className="px-4 py-4 grid grid-cols-2 gap-2 max-h-[calc(100dvh-90px)] overflow-y-auto overscroll-contain">
              {allLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    const id = link.href.replace("#", "");
                    setTimeout(() => {
                      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                    }, 150);
                  }}
                  className={`px-3 py-2 rounded-lg text-sm font-medium ${
                    activeSection === link.href.replace("#", "")
                      ? "bg-primary/20 text-[var(--text)]"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <div className="col-span-2 flex gap-2 pt-2">
                <a
                  href="/resume/Mayank_Pandey_Resume.pdf"
                  download="Mayank_Pandey_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 py-2.5 rounded-lg text-xs font-semibold glass-card text-center cursor-pointer"
                >
                  Resume
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    setTimeout(() => {
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                    }, 150);
                  }}
                  className="flex-1 py-2.5 rounded-lg text-xs font-semibold text-center solid"
                >
                  Hire Me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
