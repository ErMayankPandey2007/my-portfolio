"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Calendar, Building, X, ZoomIn } from "lucide-react";
import { achievements } from "@/data/portfolio";

export default function AchievementsSection() {
  const [selected, setSelected] = useState<(typeof achievements)[0] | null>(null);

  return (
    <section id="achievements" className="py-5 sm:py-7 relative">
      <div className="page-width">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-6"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Recognition
          </span>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl tracking-tight font-bold text-[var(--text)]">
            Achievements &amp; <span className="accent-text">Certifications</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <div className="glass-card relative rounded-xl p-6 h-full flex flex-col justify-between gap-4 group">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center">
                      <Award className="w-5 h-5 text-primary" />
                    </div>
                    <button
                      onClick={() => setSelected(item)}
                      aria-label={`Preview ${item.title}`}
                      className="p-2 rounded-full glass-card hover:border-primary/60 transition-colors cursor-pointer"
                    >
                      <ZoomIn className="w-4 h-4 text-primary" />
                    </button>
                  </div>

                  <h3 className="font-heading font-bold text-lg text-[var(--text)] group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-primary/15 flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span className="flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-primary" />
                    {item.organization}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    {item.date}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] bg-[#211d17]/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative rounded-xl max-w-lg w-full p-8 text-center space-y-5 relative"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 p-2 rounded-full glass-card hover:bg-foreground/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="w-16 h-16 mx-auto rounded-xl solid flex items-center justify-center">
                <Award className="w-8 h-8 text-[#ffffff]" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-[var(--text)]">
                {selected.title}
              </h3>
              <p className="text-sm font-medium text-primary">
                {selected.organization} • {selected.date}
              </p>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {selected.description}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
