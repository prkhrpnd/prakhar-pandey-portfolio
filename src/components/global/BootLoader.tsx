"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteContent } from "@/data/content";

export function BootLoader({ onComplete }: { onComplete: () => void }) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const seen =
      sessionStorage.getItem(siteContent.loader.sessionKey) === "1";

    if (reduced || seen) {
      onComplete();
      return;
    }

    sessionStorage.setItem(siteContent.loader.sessionKey, "1");
    setVisible(true);

    const start = performance.now();
    const duration = 1000;
    let raf = 0;

    const step = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(step);
      }
    };
    raf = requestAnimationFrame(step);

    const doneTimer = setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1250);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem(siteContent.loader.sessionKey, "1");
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Portfolio loading sequence"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void px-6"
        >
          <div className="w-full max-w-sm space-y-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-muted-grey">
              <span>{siteContent.loader.title}</span>
              <span className="font-medium text-crimson">{progress}%</span>
            </div>

            <div className="h-[2px] w-full bg-elevated">
              <div
                className="h-full bg-crimson transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleSkip}
                className="min-h-[44px] px-2 text-xs uppercase tracking-[0.18em] text-muted-grey transition-colors hover:text-soft-white"
              >
                {siteContent.loader.skipLabel} →
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
