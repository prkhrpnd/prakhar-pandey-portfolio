"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { AchievementItem, siteContent } from "@/data/content";

function AchievementMotif({
  motif,
  featured,
}: {
  motif: AchievementItem["motif"];
  featured?: boolean;
}) {
  const accent = featured ? "#E32636" : "#F5F3F0";

  const swarmDots = useMemo(() => {
    const arr: { x: number; y: number; active: boolean }[] = [];
    const total = 200;
    for (let i = 0; i < total; i++) {
      const angle = (i * 137.508) % 360;
      const rad = (angle * Math.PI) / 180;
      const r = Math.sqrt((i + 0.5) / total) * 70;
      arr.push({
        x: 90 + Math.cos(rad) * r,
        y: 80 + Math.sin(rad) * r,
        active: i < 5,
      });
    }
    return arr;
  }, []);

  if (motif === "orbital") {
    return (
      <svg viewBox="0 0 180 160" className="h-32 w-36 shrink-0" aria-hidden="true">
        <circle cx="90" cy="80" r="64" stroke="#242424" strokeWidth="1" fill="none" />
        <circle cx="90" cy="80" r="44" stroke={accent} strokeOpacity="0.85" strokeWidth="1.5" fill="none" />
        <circle cx="90" cy="80" r="18" stroke="#A6A6A6" strokeOpacity="0.35" strokeDasharray="3 4" fill="none" />
        <circle cx="90" cy="80" r="4" fill={accent} />
        <circle cx="134" cy="80" r="3" fill="#F5F3F0" />
      </svg>
    );
  }

  if (motif === "podium") {
    return (
      <svg viewBox="0 0 180 160" className="h-32 w-36 shrink-0" aria-hidden="true">
        <line x1="22" y1="132" x2="158" y2="132" stroke="#242424" strokeWidth="1.2" />
        <rect x="34" y="88" width="28" height="44" rx="2" stroke="#A6A6A6" strokeOpacity="0.4" fill="none" />
        <rect x="76" y="40" width="28" height="92" rx="2" stroke={accent} strokeWidth="1.5" fill="none" />
        <rect x="118" y="68" width="28" height="64" rx="2" stroke="#A6A6A6" strokeOpacity="0.55" fill="none" />
        <circle cx="90" cy="24" r="4" fill={accent} />
      </svg>
    );
  }

  if (motif === "swarm") {
    return (
      <svg viewBox="0 0 180 160" className="h-32 w-36 shrink-0" aria-hidden="true">
        <circle cx="90" cy="80" r="72" stroke="#242424" strokeDasharray="2 5" fill="none" />
        {swarmDots.map((d, idx) =>
          d.active ? (
            <circle key={idx} cx={d.x} cy={d.y} r="3" fill="#E32636" />
          ) : (
            <circle key={idx} cx={d.x} cy={d.y} r="1.05" fill="#A6A6A6" fillOpacity="0.32" />
          )
        )}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 160" className="h-32 w-36 shrink-0" aria-hidden="true">
      <line x1="22" y1="128" x2="158" y2="128" stroke="#242424" />
      <path d="M28 120 L72 70 L106 88 L150 32" stroke="#E32636" strokeWidth="1.6" fill="none" />
      <circle cx="150" cy="32" r="4.5" fill="#E32636" />
      <circle cx="72" cy="70" r="3" fill="#F5F3F0" />
    </svg>
  );
}

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-label="Achievements - Hall of Wins"
      className="relative scroll-mt-24 overflow-hidden px-5 py-20 sm:px-8 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 h-[480px] w-[480px] rounded-full opacity-55"
        style={{
          background:
            "radial-gradient(circle, rgba(227,38,54,0.14) 0%, rgba(143,16,29,0.06) 42%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-studio">
        <div className="mb-14 md:mb-20">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-7 bg-crimson" />
            <span className="font-display text-sm font-bold uppercase tracking-[0.22em] text-soft-white sm:text-base">
              {siteContent.achievements.eyebrow}
            </span>
          </div>

          <div className="grid grid-cols-1 items-baseline gap-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="font-display text-7xl font-bold leading-none tracking-tight text-crimson sm:text-8xl md:text-9xl">
                {siteContent.achievements.statNumber}
              </span>
            </div>

            <div className="lg:col-span-9">
              <h2 className="font-display text-3xl font-bold leading-tight tracking-[-0.02em] text-soft-white sm:text-4xl md:text-5xl">
                {siteContent.achievements.headline}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-grey sm:text-lg">
                {siteContent.achievements.subline}
              </p>
            </div>
          </div>
        </div>

        {/* Progressive open editorial chapters for the 4 verified achievements (no boxes) */}
        <div className="divide-y divide-hairline/70 border-y border-hairline/70">
          {siteContent.achievements.items.map((item, idx) => {
            const flipped = idx % 2 === 1;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 1, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid grid-cols-1 items-center gap-8 py-12 md:grid-cols-12 md:gap-12 md:py-16"
              >
                {item.featured && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-10 inset-y-0 opacity-60"
                    style={{
                      background:
                        "radial-gradient(ellipse 52% 65% at 24% 50%, rgba(227,38,54,0.09) 0%, transparent 72%)",
                    }}
                  />
                )}
                {/* Giant Ranking Numeral + Custom Visual Motif */}
                <div
                  className={`relative z-10 flex items-center justify-between gap-6 sm:justify-start md:col-span-5 ${
                    flipped ? "md:order-2 md:justify-end" : ""
                  }`}
                >
                  <motion.span
                    initial={{ scale: 0.94 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.45 }}
                    className={`font-display text-5xl font-bold leading-none tracking-tight sm:text-6xl ${
                      item.featured ? "text-crimson" : "text-soft-white/35"
                    }`}
                  >
                    {item.rankNumber}
                  </motion.span>
                  <AchievementMotif motif={item.motif} featured={item.featured} />
                </div>

                {/* Readable Institution & Context */}
                <div
                  className={`md:col-span-7 ${flipped ? "md:order-1" : ""}`}
                >
                  <p
                    className={`font-display text-sm font-semibold uppercase tracking-[0.16em] ${
                      item.featured ? "text-crimson" : "text-soft-white/90"
                    }`}
                  >
                    {item.rank}
                  </p>

                  <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-soft-white sm:text-4xl">
                    {item.institution}
                  </h3>

                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-grey sm:text-lg">
                    {item.context}
                  </p>

                  {item.verificationNote && (
                    <p className="mt-3 text-xs uppercase tracking-[0.14em] text-muted-grey/80">
                      Note: {item.verificationNote}
                    </p>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
