import BrandIcon from "@/components/BrandIcon";
import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { experiences } from "@/data/portfolio";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-5 sm:py-7">
      <div className="page-width">
        <div className="text-center mb-6">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Career Journey
          </span>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl tracking-tight font-bold text-[var(--text)]">
            Professional <span className="accent-text">Experience</span>
          </h2>
        </div>

        <div className="ml-2 space-y-4 border-l-2 border-primary/25 pl-5 sm:pl-8">
          {experiences.map((exp) => (
            <div key={exp.role} className="relative">
              <span className="absolute -left-[27px] sm:-left-[39px] top-8 size-3 rounded-full solid ring-4 ring-[var(--bg)]" />
              <div className="glass-card relative rounded-xl p-5 sm:p-7 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-heading text-lg sm:text-2xl font-bold text-[var(--text)] flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-primary" />
                      {exp.role}
                    </h3>
                    <p className="text-sm sm:text-base font-semibold text-primary mt-0.5">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs text-[var(--text-muted)]">
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-foreground/5">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      {exp.duration}
                    </span>
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-foreground/5">
                      <MapPin className="w-3.5 h-3.5 text-primary" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {exp.highlights.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-muted)]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
