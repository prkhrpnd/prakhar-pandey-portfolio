"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteContent } from "@/data/content";

export function SkillsSection() {
  const [activeId, setActiveId] = useState<string>("ga4");

  const activeTool =
    siteContent.skills.items.find((t) => t.id === activeId) ??
    siteContent.skills.items[0];

  return (
    <section
      id="skills"
      aria-label="Skills and Tools"
      className="relative scroll-mt-24 px-5 py-24 sm:px-8 md:py-32"
      style={{
        background:
          "linear-gradient(180deg, transparent 0%, rgba(21,21,21,0.32) 50%, transparent 100%)",
      }}
    >
      <div className="mx-auto max-w-studio">
        <div className="mb-14">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-6 bg-crimson" />
            <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-soft-white/85">
              {siteContent.skills.eyebrow}
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-soft-white sm:text-4xl md:text-5xl">
            {siteContent.skills.headline}
          </h2>
          <p className="mt-4 max-w-xl text-base text-muted-grey sm:text-lg">
            {siteContent.skills.subline}
          </p>
        </div>

        {/* Open Interactive Architectural Index (Hover + Focus + Touch accessible) */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="divide-y divide-hairline/70 border-y border-hairline/70 lg:col-span-6">
            {siteContent.skills.items.map((tool) => {
              const isActive = activeId === tool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onMouseEnter={() => setActiveId(tool.id)}
                  onFocus={() => setActiveId(tool.id)}
                  onClick={() => setActiveId(tool.id)}
                  aria-pressed={isActive}
                  className="group flex w-full flex-col gap-3 py-6 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson"
                >
                  <div className="flex w-full items-center justify-between gap-6">
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-mono text-xs tracking-[0.2em] transition-colors ${
                          isActive ? "text-crimson" : "text-muted-grey"
                        }`}
                      >
                        {tool.index}
                      </span>
                      <div>
                        <h3
                          className={`font-display text-2xl font-bold tracking-tight transition-colors sm:text-3xl ${
                            isActive
                              ? "text-soft-white"
                              : "text-soft-white/60 group-hover:text-soft-white/90"
                          }`}
                        >
                          {tool.name}
                        </h3>
                        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-grey">
                          {tool.role}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
                        isActive
                          ? "scale-125 bg-crimson shadow-[0_0_12px_#E32636]"
                          : "bg-hairline group-hover:bg-muted-grey"
                      }`}
                    />
                  </div>

                  {/* Mobile/Touch inline description reveal for effortless access without scrolling */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24 }}
                        className="pl-9 text-sm leading-relaxed text-soft-white/85 lg:hidden"
                      >
                        {tool.summary}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* Desktop Right Live Editorial Readout */}
          <div className="relative hidden lg:col-span-6 lg:block lg:pt-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-8 -top-6 h-56 w-72 rounded-full opacity-55"
              style={{
                background:
                  "radial-gradient(circle, rgba(227,38,54,0.12) 0%, transparent 72%)",
              }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTool.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.26 }}
                className="relative border-l-2 border-crimson pl-7"
              >
                <span className="font-mono text-xs uppercase tracking-[0.24em] text-crimson">
                  Tool {activeTool.index} · {activeTool.role}
                </span>
                <h3 className="mt-3 font-display text-4xl font-bold text-soft-white sm:text-4xl">
                  {activeTool.name}
                </h3>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-soft-white/85">
                  {activeTool.summary}
                </p>
                <div className="mt-8 border-t border-hairline/70 pt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-grey">
                  {activeTool.id === "python"
                    ? "Applied for basic data manipulation and pattern analysis"
                    : "Applied directly within EVALLO.ai · GA4 → SQL → Figma"}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
