"use client";

import React from "react";
import { motion } from "framer-motion";
import { ProjectCase, siteContent } from "@/data/content";

function ProjectEnvironmentMotif({ motif }: { motif: ProjectCase["motif"] }) {
  if (motif === "telemetry") {
    return (
      <svg viewBox="0 0 360 140" className="h-32 w-full max-w-sm" aria-hidden="true">
        <line x1="16" y1="34" x2="344" y2="34" stroke="#222222" />
        <line x1="16" y1="70" x2="344" y2="70" stroke="#222222" />
        <line x1="16" y1="106" x2="344" y2="106" stroke="#222222" />
        <path
          d="M24 34 L124 34 L186 70 L254 70 L334 106"
          fill="none"
          stroke="#E32636"
          strokeWidth="1.6"
        />
        <circle cx="124" cy="34" r="4" fill="#F5F3F0" />
        <circle cx="186" cy="70" r="4.5" fill="#E32636" />
        <circle cx="334" cy="106" r="4" fill="#A6A6A6" />
      </svg>
    );
  }
  if (motif === "ecosystem") {
    return (
      <svg viewBox="0 0 360 140" className="h-32 w-full max-w-sm" aria-hidden="true">
        <circle cx="180" cy="70" r="52" fill="none" stroke="#222222" strokeDasharray="3 4" />
        <circle cx="180" cy="70" r="30" fill="none" stroke="#E32636" strokeOpacity="0.85" strokeWidth="1.4" />
        <line x1="65" y1="70" x2="295" y2="70" stroke="#222222" />
        <circle cx="65" cy="70" r="4" fill="#A6A6A6" />
        <circle cx="180" cy="70" r="5" fill="#E32636" />
        <circle cx="295" cy="70" r="4" fill="#A6A6A6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 360 140" className="h-32 w-full max-w-sm" aria-hidden="true">
      <line x1="24" y1="118" x2="336" y2="118" stroke="#222222" />
      <line x1="180" y1="16" x2="180" y2="124" stroke="#222222" />
      <path d="M36 108 Q130 98 180 62 T320 24" fill="none" stroke="#E32636" strokeWidth="1.6" />
      <circle cx="180" cy="62" r="4.5" fill="#F5F3F0" />
      <circle cx="320" cy="24" r="4.5" fill="#E32636" />
    </svg>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-label="Projects"
      className="relative scroll-mt-24 overflow-hidden px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-studio">
        <div className="mb-14">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-6 bg-crimson" />
            <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-soft-white/90">
              {siteContent.projects.eyebrow}
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-soft-white sm:text-4xl md:text-5xl">
            {siteContent.projects.headline}
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted-grey sm:text-lg">
            {siteContent.projects.subline}
          </p>
        </div>

        <div className="divide-y divide-hairline/70 border-y border-hairline/70">
          {siteContent.projects.items.map((proj, idx) => {
            const flipped = idx % 2 === 1;
            return (
              <motion.article
                key={proj.id}
                initial={{ opacity: 1, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid grid-cols-1 gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:items-start lg:gap-14"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-4 left-0 w-1/2 opacity-50"
                  style={{
                    background:
                      idx % 2 === 0
                        ? "radial-gradient(ellipse 65% 55% at 20% 50%, rgba(143,16,29,0.12) 0%, transparent 72%)"
                        : "radial-gradient(ellipse 65% 55% at 80% 50%, rgba(143,16,29,0.1) 0%, transparent 72%)",
                  }}
                />
                <div
                  className={`relative z-10 lg:col-span-5 ${flipped ? "lg:order-2" : ""}`}
                >
                  <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em]">
                    <span className="text-crimson">{proj.index}</span>
                    <span className="text-muted-grey">{proj.context}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-soft-white sm:text-3xl">
                    {proj.title}
                  </h3>

                  <div className="mt-6">
                    <ProjectEnvironmentMotif motif={proj.motif} />
                  </div>
                </div>

                <dl
                  className={`grid grid-cols-1 gap-7 sm:grid-cols-2 lg:col-span-7 ${
                    flipped ? "lg:order-1" : ""
                  }`}
                >
                  <div>
                    <dt className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
                      01 · Problem
                    </dt>
                    <dd className="mt-2 text-base leading-relaxed text-muted-grey">
                      {proj.problem}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
                      02 · Objective
                    </dt>
                    <dd className="mt-2 text-base leading-relaxed text-muted-grey">
                      {proj.objective}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
                      03 · My Contribution
                    </dt>
                    <dd className="mt-2 text-base leading-relaxed text-soft-white/95">
                      {proj.contribution}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
                      04 · Outcome
                    </dt>
                    <dd className="mt-2 text-base leading-relaxed text-soft-white/90">
                      {proj.outcome}
                    </dd>
                  </div>
                </dl>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
