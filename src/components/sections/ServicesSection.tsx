"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Code2,
  Globe,
  Layers,
  LayoutDashboard,
  Plug,
  Rocket,
  Smartphone,
  Users,
  Webhook,
} from "lucide-react";
import { services } from "@/data/portfolio";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Code2,
  Smartphone,
  Users,
  Building2,
  LayoutDashboard,
  Webhook,
  Globe,
  Rocket,
  Plug,
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-5 sm:py-7 relative">
      <div className="page-width">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-6"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            What I Offer
          </span>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl tracking-tight font-bold text-[var(--text)]">
            Specialized <span className="accent-text">Services</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon] || Code2;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <div className="glass-card relative rounded-xl p-6 h-full flex flex-col gap-4 group hover:-translate-y-1.5 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-[var(--text)] leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
