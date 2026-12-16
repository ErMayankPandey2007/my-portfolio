import RoleTypewriter from "../RoleTypewriter";
import Image from "next/image";
import BrandIcon from "@/components/BrandIcon";
import { ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/portfolio";


const links = [
  { label: "GitHub", href: personalInfo.githubUrl },
  { label: "LinkedIn", href: personalInfo.linkedinUrl },
  { label: "Instagram", href: personalInfo.instagramUrl },
  { label: "Email", href: "mailto:" + personalInfo.email },
];

export default function HeroSection() {
  return (
    <section id="home">
      <div className="page-width hero-stage">
        <div className="studio-photo">
          <Image src="/images/mayank-cutout.png" alt="Mayank Pandey" width={885} height={1024}
            loading="eager" unoptimized />
        </div>
        <div className="hero-copy relative">
          <p className="text-[11px] font-bold uppercase tracking-[.2em] text-primary">Lucknow, India &nbsp; / &nbsp; Available for work</p>
          <h1>Mayank <span className="text-primary">Pandey</span></h1>
          <RoleTypewriter />
          <dl className="my-7 flex gap-6 sm:gap-10">
            {personalInfo.about.stats.slice(1).map(({ label, value, suffix }) => (
              <div key={label} className="flex flex-col-reverse gap-1">
                <dt className="text-[9px] font-medium uppercase tracking-wider text-[var(--text-muted)] sm:text-[10px]">{label}</dt>
                <dd className="text-3xl font-bold leading-none tracking-tight sm:text-4xl">{value}{suffix}</dd>
              </div>
            ))}
          </dl>
          <div className="hero-actions flex flex-wrap gap-3">
            <a href="#projects">View projects <ArrowUpRight size={16} /></a>
            <a href={personalInfo.whatsapp} target="_blank" rel="noopener noreferrer">
              <BrandIcon eager name="WhatsApp" /> WhatsApp me
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            {links.map(({ label, href }) => (
              <a
                key={label}
                aria-label={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="grid w-12 h-12 place-items-center rounded-full border border-white/15 hover:border-primary hover:scale-125 hover:-translate-y-1 transition-all duration-300"
              >
                <BrandIcon eager name={label} className="size-6" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
