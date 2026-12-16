"use client";

import BrandIcon from "@/components/BrandIcon";
import React, { useEffect, useState } from "react";

import { navLinks, personalInfo } from "@/data/portfolio";
import { MPLandscapeLogo } from "./MPLogo";

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <footer className="relative border-t border-primary/20 bg-[var(--card)]/50 backdrop-blur-lg pt-6 sm:pt-8 pb-8">
      <div className="page-width">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-primary/15">
          {/* Brand */}
          <div className="space-y-4">
            <a href="#home" aria-label="Mayank Pandey Home" className="block w-fit max-w-full">
              <MPLandscapeLogo />
            </a>
            <p className="text-xs font-medium text-primary">Full Stack Developer</p>
            <p className="text-sm text-[var(--text-muted)] max-w-sm leading-relaxed">
              Building scalable, secure, and high-performance web, mobile, CRM, and ERP solutions with modern technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-[var(--text)] mb-4">
              Quick Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[var(--text-muted)] hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-[var(--text)] mb-4">
              Connect
            </h4>
            <div className="flex items-center gap-3">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl glass-card hover:border-primary/60 hover:-translate-y-1 transition-all"
              >
                <BrandIcon name="GitHub" className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl glass-card hover:border-primary/60 hover:-translate-y-1 transition-all"
              >
                <BrandIcon name="LinkedIn" className="w-5 h-5 text-primary" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email"
                className="p-2.5 rounded-xl glass-card hover:border-primary/60 hover:-translate-y-1 transition-all"
              >
                <BrandIcon name="Email" className="w-5 h-5 text-primary" />
              </a>
              <a
                href={personalInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-2.5 rounded-xl glass-card hover:border-primary/60 hover:-translate-y-1 transition-all"
              >
                <BrandIcon name="WhatsApp" className="w-5 h-5 text-primary" />
              </a>
              <a
                href={personalInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-xl glass-card hover:border-primary/60 hover:-translate-y-1 transition-all"
              >
                <BrandIcon name="Instagram" className="w-5 h-5 text-primary" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>© {year} {personalInfo.name}. All rights reserved.</p>
          <p className="font-heading font-medium accent-text">
            {personalInfo.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
