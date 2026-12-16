"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MPLogo } from "./MPLogo";

export default function Preloader() {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem("mp_preloader_shown");
    if (alreadyShown) return;

    let finish: ReturnType<typeof setTimeout> | undefined;
    let current = 0;
    const interval = setInterval(() => {
      if (current === 0) setShow(true);
      current += Math.floor(Math.random() * 14) + 8;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        finish = setTimeout(() => {
          setShow(false);
          sessionStorage.setItem("mp_preloader_shown", "true");
        }, 350);
      } else {
        setProgress(current);
      }
    }, 60);

    return () => {
      clearInterval(interval);
      clearTimeout(finish);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#361d40] text-[#ffffff]"
        >
          <div className="relative flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "linear" }}
              className="w-28 h-28 rounded-full border-2 border-transparent border-t-primary border-r-primary border-b-primary p-2 flex items-center justify-center"
            />
            <div className="absolute">
              <MPLogo className="w-16 h-16" />
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 font-heading text-sm tracking-[0.25em] uppercase text-primary"
          >
            Welcome to Mayank&apos;s Portfolio
          </motion.p>

          <div className="mt-3 flex items-center gap-3 w-52">
            <div className="h-1.5 flex-1 rounded-full bg-foreground/10 overflow-hidden">
              <motion.div
                className="h-full solid"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs font-mono text-primary w-10 text-right">
              {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
