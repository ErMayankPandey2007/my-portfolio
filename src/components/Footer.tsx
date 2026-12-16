"use client";

import BrandIcon from "@/components/BrandIcon";
import React, { useEffect, useState } from "react";
import { Phone, Mail, MapPin, Briefcase, Download } from "lucide-react";

import { navLinks, personalInfo } from "@/data/portfolio";
import { MPLandscapeLogo } from "./MPLogo";

export default function Footer({ onOpenResume }: { onOpenResume?: () => void }) {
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

          {/* Connect */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-[var(--text)]">
              Connect
            </h4>

            <div className="space-y-2 text-sm text-[var(--text-muted)]">
              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2.5 hover:text-[var(--text)] transition-colors"
              >
                <Phone className="w-4 h-4 text-[var(--primary)] shrink-0" />
                <span>{personalInfo.phone}</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2.5 hover:text-[var(--text)] transition-colors"
              >
                <Mail className="w-4 h-4 text-[var(--primary)] shrink-0" />
                <span>{personalInfo.email}</span>
              </a>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[var(--primary)] shrink-0" />
                <span>{personalInfo.location}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href="#contact"
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-[#8B5CF6] to-[#D946EF] hover:opacity-90 transition-opacity"
              >
                <Briefcase className="w-3.5 h-3.5" />
                Hire Me
              </a>
              {onOpenResume && (
                <button
                  onClick={onOpenResume}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold glass-card hover:border-[var(--primary)] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[var(--primary)]" />
                  Download Resume
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-11 h-11 rounded-full flex items-center justify-center border border-white/15 hover:border-white/60 hover:scale-125 hover:-translate-y-1 transition-all duration-300"
              >
                <BrandIcon name="GitHub" className="w-6 h-6 text-[var(--text)]" />
              </a>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-full flex items-center justify-center border border-[#0A66C2]/30 hover:border-[#0A66C2] hover:scale-125 hover:-translate-y-1 transition-all duration-300"
              >
                <BrandIcon name="LinkedIn" className="w-6 h-6 text-[#0A66C2]" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email"
                className="w-11 h-11 rounded-full flex items-center justify-center border border-[#EA4335]/30 hover:border-[#EA4335] hover:scale-125 hover:-translate-y-1 transition-all duration-300"
              >
                <BrandIcon name="Email" className="w-6 h-6 text-[#EA4335]" />
              </a>
              <a
                href={personalInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-11 h-11 rounded-full flex items-center justify-center border border-[#25D366]/30 hover:border-[#25D366] hover:scale-125 hover:-translate-y-1 transition-all duration-300"
              >
                <BrandIcon name="WhatsApp" className="w-6 h-6 text-[#25D366]" />
              </a>
              <a
                href={personalInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-11 h-11 rounded-full flex items-center justify-center border border-[#E4405F]/30 hover:border-[#E4405F] hover:scale-125 hover:-translate-y-1 transition-all duration-300"
              >
                <BrandIcon name="Instagram" className="w-6 h-6 text-[#E4405F]" />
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
