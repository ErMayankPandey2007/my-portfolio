import Image from "next/image";
import { MapPin } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section id="about" className="py-5 sm:py-7">
      <div className="page-width grid items-center gap-7 lg:grid-cols-[.87fr_1.13fr] lg:gap-12">
        <figure className="about-photo relative mx-auto lg:ml-0 w-full max-w-md overflow-hidden rounded-[2rem] border border-primary/15 bg-white shadow-xl shadow-stone-950/10">
          <Image src="/images/mayank-profile.jpg" width={885} height={1024}
            alt="Mayank Pandey" sizes="(max-width: 500px) 90vw, 448px"
            className="aspect-[4/5] w-full object-cover object-top" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#12100d] via-[#12100d]/75 to-transparent px-7 pt-20 pb-7 text-white">
            <p className="text-2xl font-bold tracking-tight">{personalInfo.name}</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-orange-100">
              <MapPin size={15} /> {personalInfo.location}
            </p>
          </figcaption>
        </figure>
        <div className="about-copy">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">About Me</span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            {personalInfo.about.heading}
          </h2>
          <div className="mt-4 space-y-3 leading-relaxed text-[var(--text-muted)]">
            <p>
              I’m Mayank, a <strong>MERN Stack Developer</strong> at <strong>DigiCoders Technologies</strong> in Lucknow.
              I work directly with clients to understand how their teams operate, then build and deploy the software they use every day.
            </p>
            <p>
              For <strong>School ERP</strong>, I built fee calculations, reporting APIs and a dashboard with different permissions for staff.
              For <strong>Devagya Solar CRM</strong>, I helped sales teams track leads from the first inquiry through site surveys and installation.
            </p>
            <p>
              On <strong>AayupOnes HRMS</strong>, I developed attendance and payroll features and optimized database queries.
              I use <strong>React, Node.js, Express and MongoDB</strong> to connect these dashboards to the data behind them.
            </p>
            <p>
              I also build <strong>Flutter apps</strong> with real-time alerts through Firebase Cloud Messaging.
              Across web and mobile, I use role-based access and JWT authentication to control which records each person can view or update.
            </p>
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-primary/20 pt-4 sm:grid-cols-4">
            {personalInfo.about.stats.map(({ label, value, suffix }) => (
              <div key={label} className="flex flex-col-reverse gap-1">
                <dt className="text-xs font-medium text-[var(--text-muted)]">{label}</dt>
                <dd className="text-3xl font-bold tracking-tight text-primary">{value}{suffix}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
