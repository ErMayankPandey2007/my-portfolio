"use client";

import BrandIcon from "@/components/BrandIcon";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Eye, Layers, X, CheckCircle2 } from "lucide-react";

import {
  projectCategories,
  projects,
  ProjectCategory,
  ProjectItem,
} from "@/data/portfolio";

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All Projects");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered =
    activeCategory === "All Projects"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-5 sm:py-7 relative">
      <div className="page-width">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-6"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Portfolio Showcase
          </span>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl tracking-tight font-bold text-[var(--text)]">
            Featured <span className="accent-text">Projects</span>
          </h2>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeCategory === cat
                  ? "solid"
                  : "glass-card text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
            >
              <div className="glass-card relative rounded-xl overflow-hidden h-full flex flex-col group">
                {/* Thumbnail */}
                <div
                  className={`relative min-h-44 bg-[#211d17] dark-panel p-6 flex flex-col justify-between gap-4 overflow-hidden`}
                >
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#211d17] text-[#ffffff] backdrop-blur-md">
                      {project.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-primary/20 text-primary border border-primary/30">
                      {project.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[#ffffff]/90">
                    <Layers className="w-5 h-5 text-primary" />
                    <span className="font-heading font-bold text-lg sm:line-clamp-1">
                      {project.title.split("–")[0].trim()}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <h3 className="font-heading font-bold text-lg text-[var(--text)] group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[var(--text-muted)] sm:line-clamp-2 leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] bg-primary/15 text-primary border border-primary/20"
                        >
                          <BrandIcon name={tech} />
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-primary/15">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold solid hover:opacity-90 transition-opacity cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View Details
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Live Website"
                          title="Live Website"
                          className="p-2.5 rounded-xl glass-card hover:border-primary/60"
                        >
                          <ExternalLink className="w-4 h-4 text-primary" />
                        </a>
                      )}
                      {project.adminUrl && (
                        <a
                          href={project.adminUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Admin Panel"
                          title="Admin Panel"
                          className="px-2.5 py-2 rounded-xl glass-card text-[11px] font-semibold text-primary hover:border-primary/60"
                        >
                          Admin
                        </a>
                      )}
                      {project.apkUrl && (
                        <a
                          href={project.apkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Play Store App"
                          title="Play Store App"
                          className="px-2.5 py-2 rounded-xl glass-card text-[11px] font-semibold text-primary hover:border-primary/60"
                        >
                          App
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="GitHub Repository"
                          className="p-2.5 rounded-xl glass-card hover:border-primary/60"
                        >
                          <BrandIcon name="GitHub" className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] bg-[#211d17]/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {selectedProject.category} • {selectedProject.status}
                  </span>
                  <h3 className="mt-1 font-heading text-2xl font-bold text-[var(--text)]">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="p-2 rounded-full glass-card hover:bg-foreground/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                {selectedProject.fullDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-heading font-semibold text-sm text-[var(--text)] mb-2.5">
                    Key Features
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-muted)]">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-heading font-semibold text-sm text-[var(--text)] mb-2.5">
                    My Contributions
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.contributions.map((c) => (
                      <li key={c} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-muted)]">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="font-heading font-semibold text-sm text-[var(--text)] mb-2.5">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-primary/15 text-primary border border-primary/25"
                    >
                      <BrandIcon name={tech} />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>


              <div className="flex flex-wrap gap-3 pt-2">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full text-xs font-semibold solid"
                  >
                    Open Live Website
                  </a>
                )}
                {selectedProject.adminUrl && (
                  <a
                    href={selectedProject.adminUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full text-xs font-semibold solid"
                  >
                    Open Admin Panel
                  </a>
                )}
                {selectedProject.apkUrl && (
                  <a
                    href={selectedProject.apkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full text-xs font-semibold solid"
                  >
                    Download App (Play Store)
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
