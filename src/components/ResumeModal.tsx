"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Printer, X, Mail, MapPin, Briefcase, GraduationCap, Code2 } from "lucide-react";
import { education, experiences, personalInfo, skills } from "@/data/portfolio";

export default function ResumeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-[#361d40]/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative rounded-xl max-w-3xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-10 space-y-6"
          >
            <div className="flex items-start justify-between gap-4 border-b border-primary/20 pb-5">
              <div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--text)]">
                  {personalInfo.name}
                </h2>
                <p className="text-sm font-semibold accent-text">{personalInfo.role}</p>
                <div className="flex flex-wrap gap-4 mt-2 text-xs text-[var(--text-muted)]">
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-primary" />
                    {personalInfo.email}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    {personalInfo.location}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold solid cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <button
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="p-2 rounded-full glass-card hover:bg-foreground/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-primary">
                Professional Summary
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {personalInfo.about.paragraphs[0]} {personalInfo.about.paragraphs[1]}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-primary flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Work Experience
              </h3>
              {experiences.map((exp, i) => (
                <div key={i} className="p-4 rounded-xl bg-foreground/5 space-y-2">
                  <div className="flex justify-between text-sm font-bold text-[var(--text)]">
                    <span>{exp.role} — {exp.company}</span>
                    <span className="text-xs text-primary">{exp.duration}</span>
                  </div>
                  <ul className="list-disc list-inside text-xs text-[var(--text-muted)] space-y-1">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-primary flex items-center gap-2">
                <GraduationCap className="w-4 h-4" /> Education
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {education.map((edu) => (
                  <div key={edu.degree} className="p-3.5 rounded-xl bg-foreground/5">
                    <p className="font-heading font-bold text-sm text-[var(--text)]">{edu.degree}</p>
                    <p className="text-xs text-[var(--text-muted)]">{edu.institution} ({edu.duration})</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-primary flex items-center gap-2">
                <Code2 className="w-4 h-4" /> Technical Skills
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((s) => (
                  <span
                    key={s.name}
                    className="px-2.5 py-1 rounded-full text-xs bg-primary/15 text-primary border border-primary/20"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
