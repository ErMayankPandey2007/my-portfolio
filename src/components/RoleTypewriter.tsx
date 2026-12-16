"use client";

import { useEffect, useState } from "react";
import { personalInfo } from "@/data/portfolio";

const titles = personalInfo.animatedTitles;

export default function RoleTypewriter() {
  const [role, setRole] = useState(titles[0]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number;
    let index = 0;
    let length = titles[index].length;
    let deleting = true;

    function tick() {
      const title = titles[index];
      length += deleting ? -1 : 1;
      setRole(title.slice(0, length));
      let delay = deleting ? 35 : 75;
      if (length === 0) {
        index = (index + 1) % titles.length;
        deleting = false;
        delay = 180;
      } else if (length === title.length) {
        deleting = true;
        delay = 2100;
      }
      timer = window.setTimeout(tick, delay);
    }

    function sync() {
      window.clearTimeout(timer);
      if (preference.matches) {
        setRole(titles[index]);
      } else if (!document.hidden) {
        timer = window.setTimeout(tick, deleting && length === titles[index].length ? 2100 : 100);
      }
    }
    sync();
    preference.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearTimeout(timer);
      preference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div className="mt-2 flex items-center gap-2 text-[clamp(.875rem,4.1vw,1.5rem)] font-semibold tracking-tight">
      <span className="sr-only">{titles.join(", ")}</span>
      <span aria-hidden className="hidden h-0.5 w-8 bg-primary sm:block" />
      <span aria-hidden className="grid pr-1">
        {titles.map((title) => (
          <span key={title} className="invisible col-start-1 row-start-1">{title}</span>
        ))}
        <span className="col-start-1 row-start-1">{role}<i className="typing-caret" /></span>
      </span>
    </div>
  );
}
