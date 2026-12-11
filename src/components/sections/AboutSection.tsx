"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { siteContent } from "@/data/content";

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const accentY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <section
      ref={ref}
      id="about"
      aria-label="About Me"
      className="relative scroll-mt-24 overflow-hidden px-5 py-20 sm:px-8 md:py-28"
      style={{
        background:
          "linear-gradient(180deg, transparent 0%, rgba(21,21,21,0.36) 50%, transparent 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-1/3 h-[420px] w-[420px] rounded-full opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(143,16,29,0.18) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-studio">
        <div className="mb-10 flex items-center gap-3">
          <span className="h-[2px] w-6 bg-crimson" />
          <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-soft-white/90">
            {siteContent.about.eyebrow}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <motion.div
            initial={{ opacity: 1, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-soft-white sm:text-4xl md:text-5xl">
              {siteContent.about.headline}
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-grey">
              {siteContent.about.narrative}
            </p>

            <p className="mt-7 font-display text-xl font-medium tracking-tight text-soft-white sm:text-2xl">
              <span className="text-crimson">“</span>
              {siteContent.about.editorialHighlight}
              <span className="text-crimson">”</span>
            </p>
          </motion.div>

          {/* Moving complementary foreground layer (open borderless editorial rows) */}
          <motion.div
            style={{ y: accentY }}
            className="space-y-6 border-l border-crimson/40 pl-7 lg:col-span-5"
          >
            {siteContent.about.pillars.map((p) => (
              <div
                key={p.label}
                className="flex items-baseline justify-between gap-4 border-b border-hairline/70 pb-5 last:border-b-0 last:pb-0"
              >
                <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
                  {p.label}
                </span>
                <span className="text-right font-display text-base font-medium text-soft-white sm:text-lg">
                  {p.value}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
