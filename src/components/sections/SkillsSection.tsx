"use client";

import BrandIcon from "@/components/BrandIcon";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { skillCategories, skills, SkillCategory } from "@/data/portfolio";

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("All");

  const filtered =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-5 sm:py-7 relative overflow-hidden">
      <div className="page-width">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-6"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Technical Expertise
          </span>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl tracking-tight font-bold text-[var(--text)]">
            Skills &amp; <span className="accent-text">Technologies</span>
          </h2>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {skillCategories.map((cat) => (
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

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          {filtered.map((skill, idx) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.3) }}
            >
              <div className="glass-card rounded-xl p-4 h-full flex flex-col items-center justify-center text-center gap-2.5 group hover:border-primary/60 transition-all">
                <div className="w-16 h-16 rounded-full flex items-center justify-center border border-white/10 group-hover:border-primary/60 group-hover:scale-125 group-hover:-translate-y-1 transition-all duration-300">
                  <BrandIcon name={skill.name} className="size-10" />
                </div>
                <h3 className="font-heading font-semibold text-sm text-[var(--text)]">
                  {skill.name}
                </h3>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-foreground/5 text-[var(--text-muted)]">
                  {skill.level}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Infinite Tech Marquee */}
        <div className="mt-8 overflow-hidden py-4 border-y border-primary/15">
          <div className="animate-marquee gap-8 items-center">
            {[...skills, ...skills].map((s, i) => (
              <span
                key={`${s.name}-${i}`}
                className="inline-flex items-center gap-2 mx-4 text-sm font-heading font-semibold tracking-wider uppercase text-[var(--text-muted)] hover:text-primary transition-colors whitespace-nowrap"
              >
                <BrandIcon name={s.name} className="size-5" /> {s.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
