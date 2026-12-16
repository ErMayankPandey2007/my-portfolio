"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import BrandIcon from "@/components/BrandIcon";
import { personalInfo } from "@/data/portfolio";

const contacts = [
  ["Email", personalInfo.email, "mailto:" + personalInfo.email],
  ["WhatsApp", "WhatsApp", personalInfo.whatsapp],
  ["LinkedIn", "LinkedIn", personalInfo.linkedinUrl],
  ["GitHub", "GitHub", personalInfo.githubUrl],
  ["Instagram", "Instagram", personalInfo.instagramUrl],
];

export default function ContactSection() {
  const [emailDraft, setEmailDraft] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    for (const key of ["fullName", "message"]) {
      if (!read(key)) {
        const field = form.elements.namedItem(key) as HTMLInputElement | HTMLTextAreaElement;
        field.setCustomValidity("Please enter more than just spaces.");
        field.reportValidity();
        return;
      }
    }

    const subject = read("subject") || read("projectType") || "Portfolio inquiry";
    const body = [
      "Hi Mayank,",
      "",
      read("message"),
      "",
      read("projectType") && "Project: " + read("projectType"),
      read("budget") && "Budget: " + read("budget"),
      "Name: " + read("fullName"),
      "Email: " + read("email"),
      read("mobile") && "Phone: " + read("mobile"),
    ].filter((line, index) => line || index === 1 || index === 3).join("\n");

    const button = (event.nativeEvent as SubmitEvent).submitter;
    if (button?.getAttribute("value") === "email") {
      setEmailDraft(true);
      window.location.href = "mailto:" + personalInfo.email + "?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    } else {
      const url = new URL(personalInfo.whatsapp);
      url.searchParams.set("text", subject + "\n\n" + body);
      window.open(url.href, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <section id="contact" className="py-5 sm:py-7">
      <div className="page-width">
        <div className="mb-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Get in touch</span>
          <h2 className="mt-2 text-3xl sm:text-4xl">
            Let&apos;s Build Something <span className="accent-text">Amazing Together</span>
          </h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-[2fr_3fr]">
          <aside className="glass-card order-last flex flex-col justify-center gap-5 p-5 sm:p-8 lg:order-first">
            <div>
              <h3 className="text-xl font-semibold">Direct contact</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                Prefer a quick chat? Reach me directly or explore my work on GitHub.
              </p>
            </div>
            <div className="divide-y divide-foreground/10">
              {contacts.map(([brand, label, href]) => (
                <a key={brand} href={href} target={brand === "Email" ? undefined : "_blank"}
                  rel="noopener noreferrer" className="flex items-center gap-3 py-4 text-sm hover:text-primary">
                  <BrandIcon name={brand} className="size-5" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{label}</span>
                  <ArrowUpRight aria-hidden className="ml-auto size-4 shrink-0 text-primary" />
                </a>
              ))}
            </div>
          </aside>
          <form onSubmit={handleSubmit} className="glass-card grid min-w-0 gap-5 p-4 sm:p-7"
            onInput={(event) => {
              const field = event.target;
              if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.setCustomValidity("");
              setEmailDraft(false);
            }}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-semibold">Project inquiry</h3>
              <span className="text-xs text-[var(--text-muted)]">* Required fields</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label>Full name *
                <input name="fullName" autoComplete="name" placeholder="Your name" maxLength={80} required />
              </label>
              <label>Email address *
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required />
              </label>
              <label>Mobile number
                <input name="mobile" type="tel" autoComplete="tel" placeholder="+91 98765 43210" maxLength={24} />
              </label>
              <label>Subject
                <input name="subject" placeholder="What do you need?" maxLength={100} />
              </label>
              <label>Project type
                <select name="projectType" defaultValue="">
                  <option value="">Select a project type</option>
                  <option>Full Stack Web App</option>
                  <option>MERN Stack Application</option>
                  <option>Custom CRM / ERP</option>
                  <option>Mobile App (Flutter)</option>
                  <option>Business Website</option>
                  <option>Other</option>
                </select>
              </label>
              <label>Budget
                <select name="budget" defaultValue="">
                  <option value="">Open to discussion</option>
                  <option>Under ₹25,000</option>
                  <option>₹25,000 – ₹75,000</option>
                  <option>Over ₹75,000</option>
                </select>
              </label>
            </div>
            <label>Message *
              <textarea name="message" rows={4} maxLength={1200} required
                placeholder="Tell me what you want to build and when you need it." />
            </label>
            <div className="space-y-3">
              <p className="text-sm text-[var(--text-muted)]" role="status">
                {emailDraft ? "If your email app didn’t open, try WhatsApp or email " + personalInfo.email + " directly."
                  : "Choose an app to review your draft, then press Send there."}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <button type="submit" value="whatsapp" className="solid">
                  <BrandIcon name="WhatsApp" className="size-5" /> Open WhatsApp
                </button>
                <button type="submit" value="email" className="glass-card">
                  <Mail size={18} /> Open email
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
