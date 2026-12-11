"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { siteContent } from "@/data/content";

export function EducationSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 45%"],
  });

  // Animated trajectory path progress on scroll
  const lineScaleX = useTransform(scrollYProgress, [0, 0.85], [0.08, 1]);
  const lineScaleY = useTransform(scrollYProgress, [0, 0.85], [0.1, 1]);

  return (
    <section
      ref={ref}
      id="education"
      aria-label="Education - A Timeline in Motion"
      className="relative scroll-mt-24 overflow-hidden px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="relative z-10 mx-auto max-w-studio">
        <div className="mb-14">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-6 bg-crimson" />
            <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-soft-white/90">
              {siteContent.education.eyebrow}
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-soft-white sm:text-4xl md:text-5xl">
            {siteContent.education.headline}
          </h2>
        </div>

        {/* Desktop Horizontal Illuminated Trajectory Timeline */}
        <div className="hidden md:block">
          <div className="relative mb-10 h-[2px] w-full bg-elevated">
            <motion.div
              style={{ scaleX: lineScaleX, transformOrigin: "left center" }}
              className="h-full w-full bg-gradient-to-r from-crimson via-crimson to-soft-white/80 shadow-[0_0_16px_rgba(227,38,54,0.45)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-14">
            {siteContent.education.stages.map((st, idx) => (
              <motion.div
                key={st.id}
                initial={{ opacity: 1, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pt-2"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      idx === 0
                        ? "bg-crimson shadow-[0_0_10px_#E32636]"
                        : "bg-soft-white shadow-[0_0_10px_rgba(245,243,240,0.6)]"
                    }`}
                  />
                  <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-crimson">
                    {st.stage} · {st.period}
                  </span>
                </div>

                <h3 className="font-display text-3xl font-bold text-soft-white lg:text-4xl">
                  {st.institution}
                </h3>
                <p className="mt-2 text-lg font-medium text-muted-grey">
                  {st.degree}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Vertical Illuminated Trajectory Timeline */}
        <div className="relative space-y-10 pl-7 md:hidden">
          <div className="absolute bottom-2 left-2 top-2 w-[2px] bg-elevated">
            <motion.div
              style={{ scaleY: lineScaleY, transformOrigin: "top center" }}
              className="h-full w-full bg-crimson"
            />
          </div>

          {siteContent.education.stages.map((st, idx) => (
            <div key={st.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full ${
                  idx === 0 ? "bg-crimson" : "bg-soft-white"
                }`}
              />
              <div className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
                {st.stage} · {st.period}
              </div>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-soft-white">
                {st.institution}
              </h3>
              <p className="mt-1 text-base text-muted-grey">{st.degree}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
