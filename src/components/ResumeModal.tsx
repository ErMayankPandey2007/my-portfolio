"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Printer, X, Mail, MapPin, Phone, Briefcase, GraduationCap, Code2, Award } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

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
          className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card gradient-border rounded-3xl max-w-3xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-10 space-y-6"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-purple-500/20 pb-5">
              <div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--text)]">
                  MAYANK PANDEY
                </h2>
                <p className="text-sm font-semibold gradient-text">MERN Stack Developer</p>
                <div className="flex flex-wrap gap-4 mt-2 text-xs text-[var(--text-muted)]">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#D946EF]" />
                    {personalInfo.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-[#38BDF8]" />
                    {personalInfo.email}
                  </span>
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-emerald-400" />
                    +91-7549910025 / {personalInfo.phone}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-[#8B5CF6] to-[#D946EF] cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <button
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="p-2 rounded-full glass-card hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-2">
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-[#38BDF8]">
                Professional Summary
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Motivated MERN Stack Developer with hands-on experience building full-stack web applications using MongoDB, Express.js, React.js, and Node.js. Skilled in REST API design, JWT authentication, and role-based access control. Delivered 10+ live production-deployed projects — ERP systems, multi-panel B2B/B2C platforms, hotel booking systems, and corporate portals.
              </p>
            </div>

            {/* Skills */}
            <div className="space-y-2">
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-[#38BDF8] flex items-center gap-2">
                <Code2 className="w-4 h-4" /> Skills
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[var(--text-muted)]">
                <p><strong className="text-[var(--text)]">Frontend:</strong> React.js, JavaScript ES6+, Tailwind CSS, HTML, CSS</p>
                <p><strong className="text-[var(--text)]">Backend:</strong> Node.js, Express.js, REST API Design</p>
                <p><strong className="text-[var(--text)]">Database:</strong> MongoDB, Schema Design</p>
                <p><strong className="text-[var(--text)]">Auth &amp; Security:</strong> JWT Authentication, Role-Based Access Control (RBAC)</p>
                <p className="sm:col-span-2"><strong className="text-[var(--text)]">Tools &amp; Deploy:</strong> Git &amp; GitHub, Vercel, Render, Nodemailer, PDF Generation, Custom Domains</p>
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-3">
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-[#38BDF8] flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Professional Experience
              </h3>
              <div className="p-4 rounded-2xl bg-foreground/5 space-y-2">
                <div className="flex flex-wrap justify-between gap-2 text-sm font-bold text-[var(--text)]">
                  <span>Full Stack Developer — DigiCoders Technologies Pvt. Ltd., Lucknow</span>
                  <span className="text-xs text-[#D946EF]">1 Year (2025)</span>
                </div>
                <ul className="list-disc list-inside text-xs text-[var(--text-muted)] space-y-1">
                  <li>Designed and developed 10+ production-deployed web apps — ERP systems, multi-panel B2B/B2C platforms, hotel booking systems, and corporate portals</li>
                  <li>Built secure REST APIs with JWT authentication and RBAC for platforms with up to 10 distinct user role panels</li>
                  <li>Handled complete development cycle — MongoDB schema, Node.js/Express.js backend, React.js frontend, Vercel/Render deployment with custom domains</li>
                  <li>Collaborated with senior developers on requirement analysis, feature development, debugging, and performance optimization</li>
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-foreground/5 space-y-2">
                <div className="flex flex-wrap justify-between gap-2 text-sm font-bold text-[var(--text)]">
                  <span>Summer Training — Python with Django | DigiCoders Technologies, Lucknow</span>
                  <span className="text-xs text-[#D946EF]">2024</span>
                </div>
                <ul className="list-disc list-inside text-xs text-[var(--text-muted)] space-y-1">
                  <li>Built a Hospital Management System — managing patients, doctors, appointments, billing, and medical records</li>
                  <li>Implemented Django backend with models, views, URL routing, CRUD operations, authentication, and role-based access</li>
                </ul>
              </div>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-[#38BDF8] flex items-center gap-2">
                <GraduationCap className="w-4 h-4" /> Education
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-foreground/5">
                  <p className="font-heading font-bold text-sm text-[var(--text)]">Diploma in Computer Science Engineering (71%)</p>
                  <p className="text-xs text-[var(--text-muted)]">Govt. Polytechnic Sikandra, Kanpur Dehat (2022–2025)</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-foreground/5">
                  <p className="font-heading font-bold text-sm text-[var(--text)]">High School (CBSE)</p>
                  <p className="text-xs text-[var(--text-muted)]">Manava Bharati Heritage School, Chand Bihar (2021–2022)</p>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="space-y-2">
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-[#38BDF8] flex items-center gap-2">
                <Award className="w-4 h-4" /> Additional Information
              </h3>
              <ul className="list-disc list-inside text-xs text-[var(--text-muted)] space-y-1">
                <li>Training &amp; Certification: 1-Year Full Stack Developer Apprenticeship at DigiCoders Technologies, Lucknow</li>
                <li>Successfully Completed 10+ Projects: School ERP, Unixa B2B/B2C, Prime Residency, Delhi Tour Cab, Omkrit Hotel, The UV Salon, Triveni Inframech, College Fee Management, Restaurant Panel, Gaming App</li>
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
