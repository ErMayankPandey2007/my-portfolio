"use client";

import React from "react";
import { motion } from "framer-motion";
import { processSteps } from "@/data/portfolio";

export default function ProcessSection() {
  return (
    <section id="process" className="py-5 sm:py-7 relative overflow-hidden">
      <div className="page-width">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-6"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            How I Work
          </span>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl tracking-tight font-bold text-[var(--text)]">
            Development <span className="accent-text">Process</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          {processSteps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="relative"
            >
              <div className="glass-card relative rounded-xl p-6 h-full flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-2xl font-bold accent-text">
                    {item.step}
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                </div>
                <h3 className="font-heading font-bold text-base text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
