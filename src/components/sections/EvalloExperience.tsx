"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteContent } from "@/data/content";

const TREND_POINTS = [
  { label: "Entry", x: 34, y: 58, note: "Initial session arrival across landing route" },
  { label: "Explore", x: 138, y: 42, note: "Active navigation & feature discovery" },
  { label: "Interact", x: 244, y: 92, note: "Hesitation & drop-off cluster surfaced in GA4" },
  { label: "Core Step", x: 350, y: 122, note: "Friction narrows downstream progression" },
  { label: "Return", x: 448, y: 106, note: "Repeat behaviour tracked for SQL validation" },
];

const FUNNEL_STEPS = [
  { id: "f1", step: "Landing Arrival", widthPct: 100, tag: "Acquisition baseline" },
  { id: "f2", step: "Feature Exploration", widthPct: 76, tag: "Primary engagement" },
  { id: "f3", step: "Key Flow Action", widthPct: 48, tag: "Friction inspection point" },
  { id: "f4", step: "Flow Completion", widthPct: 34, tag: "Post-friction segment" },
];

const TRAFFIC_SOURCES = [
  { id: "t1", channel: "Organic Search", ratio: 0.78, role: "Intent-driven discovery" },
  { id: "t2", channel: "Direct", ratio: 0.56, role: "Returning user sessions" },
  { id: "t3", channel: "Referral", ratio: 0.38, role: "Partner & community links" },
  { id: "t4", channel: "Social", ratio: 0.24, role: "Top-of-funnel exploration" },
];

const SQL_RAW_ROWS = [
  { id: "s_901", stage: "Landing", source: "Organic", event: "page_view", flag: "Normal" },
  { id: "s_902", stage: "Core Flow", source: "Direct", event: "step_pause", flag: "Friction" },
  { id: "s_903", stage: "Core Flow", source: "Organic", event: "exit_route", flag: "Friction" },
  { id: "s_904", stage: "Explore", source: "Referral", event: "feature_click", flag: "Engaged" },
];

const SQL_STRUCTURED_ROWS = [
  { segment: "Core Flow · Multi-Step", pattern: "Repeated exit cluster", priority: "Primary UX focus" },
  { segment: "Landing · Organic Intent", pattern: "Fast initial navigation", priority: "Preserve entry clarity" },
  { segment: "Explore · Referral Cohort", pattern: "Needs clearer path cue", priority: "Guide next action" },
];

export default function EvalloExperience() {
  const evallo = siteContent.experience.evallo;

  const sectionRef = useRef<HTMLElement>(null);
  const ga4Ref = useRef<HTMLDivElement>(null);
  const sqlRef = useRef<HTMLDivElement>(null);
  const figmaRef = useRef<HTMLDivElement>(null);

  const ga4InView = useInView(ga4Ref, { once: true, amount: 0.25 });
  const sqlInView = useInView(sqlRef, { once: true, amount: 0.25 });
  const figmaInView = useInView(figmaRef, { once: true, amount: 0.25 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const pipelineScale = useTransform(scrollYProgress, [0.06, 0.75], [0.12, 1]);

  const [activeTrendIdx, setActiveTrendIdx] = useState<number>(2);
  const [ga4View, setGa4View] = useState<"journey" | "acquisition">("journey");
  const [sqlMode, setSqlMode] = useState<"raw" | "structured">("structured");
  const [figmaMode, setFigmaMode] = useState<"friction" | "concept">("concept");
  const [conceptValidated, setConceptValidated] = useState<boolean>(false);

  const stageAnalytics = evallo.stages[0];
  const stageSql = evallo.stages[1];
  const stageFigma = evallo.stages[2];

  return (
    <article
      ref={sectionRef}
      aria-label={evallo.role}
      className="mb-36 sm:mb-48"
    >
      {/* 1. Chapter Introduction & Scroll-driven Progression Beam */}
      <div className="mb-16 sm:mb-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-crimson">
              01 · {evallo.role}
            </span>
            <h3 className="mt-3 font-display text-4xl font-bold tracking-[-0.025em] text-soft-white sm:text-5xl lg:text-6xl">
              {evallo.company}
            </h3>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-grey sm:text-lg">
              {evallo.summary}
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-grey">
              Connected Product Workflow
            </span>
            <p className="mt-2 font-mono text-xs tracking-[0.18em] text-soft-white">
              {evallo.workflowLabel}
            </p>
          </div>
        </div>

        {/* Continuous Crimson Workflow Beam */}
        <div className="relative mt-10 h-px w-full bg-hairline">
          <motion.div
            style={{ scaleX: pipelineScale, transformOrigin: "left center" }}
            className="h-full w-full bg-gradient-to-r from-crimson via-[#ff5260] to-deep-red shadow-[0_0_16px_rgba(227,38,54,0.4)]"
          />
        </div>
      </div>

      {/* 2. Stage 01 - Google Analytics 4 (Analytics & User Behaviour) */}
      <div
        ref={ga4Ref}
        className="grid grid-cols-1 gap-14 border-b border-hairline/70 pb-24 lg:grid-cols-12 lg:gap-16 lg:pb-32"
      >
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-crimson">
            <span>Stage {stageAnalytics.step}</span>
            <span className="h-px w-8 bg-crimson/50" />
            <span className="text-muted-grey">{stageAnalytics.tool}</span>
          </div>

          <h4 className="mt-4 font-display text-2xl font-bold tracking-tight text-soft-white sm:text-4xl">
            {stageAnalytics.title}
          </h4>
          <p className="mt-2 text-sm font-medium text-soft-white/85 sm:text-base">
            {stageAnalytics.headline}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-grey sm:text-base">
            {stageAnalytics.description}
          </p>

          <ul className="mt-8 space-y-3 border-l border-crimson/35 pl-5">
            {stageAnalytics.focusPoints.map((pt) => (
              <li key={pt} className="text-sm text-soft-white/85">
                {pt}
              </li>
            ))}
          </ul>

          {/* Interactive View Selector (Borderless hairline underline tabs) */}
          <div className="mt-9 flex flex-wrap items-center gap-6 border-b border-hairline/70">
            <button
              type="button"
              onClick={() => setGa4View("journey")}
              className={`border-b-2 pb-2.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson ${
                ga4View === "journey"
                  ? "border-crimson text-soft-white"
                  : "border-transparent text-muted-grey hover:text-soft-white"
              }`}
            >
              Engagement & Funnel
            </button>
            <button
              type="button"
              onClick={() => setGa4View("acquisition")}
              className={`border-b-2 pb-2.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson ${
                ga4View === "acquisition"
                  ? "border-crimson text-soft-white"
                  : "border-transparent text-muted-grey hover:text-soft-white"
              }`}
            >
              Acquisition & Funnel
            </button>
          </div>
        </div>

        {/* GA4 Open Floating Dark-Canvas Graphs (Zero outer box frames) */}
        <div className="relative lg:col-span-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 bg-[radial-gradient(ellipse_at_top_right,rgba(227,38,54,0.12),transparent_65%)]"
          />

          <div className="relative space-y-14">
            {/* Primary Graph Slot (Switches smoothly between Engagement Trend & Acquisition Distribution) */}
            <AnimatePresence mode="wait">
              {ga4View === "journey" ? (
                <motion.div
                  key="ga4-engagement-line"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35 }}
                  className="border-t border-hairline/70 pt-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-crimson">
                        Illustrative Chart 01 · User Engagement Curve
                      </span>
                      <h5 className="mt-1 font-display text-base font-semibold text-soft-white">
                        Journey Retention vs. Drop-Off Inspection
                      </h5>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-grey">
                      Conceptual Example
                    </span>
                  </div>

                  <div className="mt-5">
                    <svg
                      viewBox="0 0 480 175"
                      className="h-auto w-full overflow-visible"
                      role="img"
                      aria-label="Illustrative conceptual user engagement line chart showing journey drop-off checkpoint"
                    >
                      <defs>
                        <linearGradient id="evallo-area-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#E32636" stopOpacity="0.28" />
                          <stop offset="100%" stopColor="#E32636" stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      {/* Fine grey gridlines */}
                      {[32, 68, 104, 140].map((y) => (
                        <line
                          key={y}
                          x1="20"
                          y1={y}
                          x2="465"
                          y2={y}
                          stroke="#222222"
                          strokeWidth="1"
                        />
                      ))}
                      {TREND_POINTS.map((pt) => (
                        <line
                          key={pt.label}
                          x1={pt.x}
                          y1="20"
                          x2={pt.x}
                          y2="144"
                          stroke="#1B1B1B"
                          strokeWidth="1"
                          strokeDasharray="2 3"
                        />
                      ))}

                      {/* Shaded area under curve */}
                      <path
                        d="M 34 58 C 86 48, 92 42, 138 42 C 188 42, 198 84, 244 92 C 296 101, 305 122, 350 122 C 396 122, 412 110, 448 106 L 448 140 L 34 140 Z"
                        fill="url(#evallo-area-fill)"
                      />

                      {/* Animated crimson data line */}
                      <motion.path
                        d="M 34 58 C 86 48, 92 42, 138 42 C 188 42, 198 84, 244 92 C 296 101, 305 122, 350 122 C 396 122, 412 110, 448 106"
                        fill="none"
                        stroke="#E32636"
                        strokeWidth="2.2"
                        pathLength={1}
                        strokeDasharray="1"
                        initial={{ strokeDashoffset: 1 }}
                        animate={{ strokeDashoffset: ga4InView ? 0 : 1 }}
                        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                      />

                      {/* Interactive checkpoints */}
                      {TREND_POINTS.map((pt, i) => {
                        const selected = activeTrendIdx === i;
                        return (
                          <g
                            key={pt.label}
                            className="cursor-pointer"
                            onClick={() => setActiveTrendIdx(i)}
                          >
                            {selected && (
                              <circle
                                cx={pt.x}
                                cy={pt.y}
                                r="12"
                                fill="rgba(227,38,54,0.16)"
                                stroke="rgba(227,38,54,0.5)"
                                strokeWidth="1"
                              />
                            )}
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r={selected ? "5" : "3.5"}
                              fill={selected ? "#F5F3F0" : "#0B0B0B"}
                              stroke="#E32636"
                              strokeWidth="2"
                            />
                            <text
                              x={pt.x}
                              y="162"
                              textAnchor="middle"
                              fill={selected ? "#F5F3F0" : "#8F8F8F"}
                              fontSize="10"
                              fontFamily="var(--font-inter), system-ui, sans-serif"
                            >
                              {pt.label}
                            </text>
                          </g>
                        );
                      })}
                    </svg>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-hairline/70 pt-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-crimson">
                        Checkpoint: {TREND_POINTS[activeTrendIdx].label}
                      </span>
                      <span className="text-xs text-muted-grey">
                        {TREND_POINTS[activeTrendIdx].note}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="ga4-acquisition-bars"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35 }}
                  className="border-t border-hairline/70 pt-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-crimson">
                        Illustrative Chart 02 · Traffic & Acquisition Split
                      </span>
                      <h5 className="mt-1 font-display text-base font-semibold text-soft-white">
                        Source Segmentation Spectrum
                      </h5>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-grey">
                      Conceptual Example
                    </span>
                  </div>

                  <div className="mt-6 space-y-4">
                    {TRAFFIC_SOURCES.map((src, idx) => (
                      <div key={src.id}>
                        <div className="mb-1.5 flex items-baseline justify-between text-xs">
                          <span className="font-medium text-soft-white">
                            {src.channel}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-grey">
                            {src.role}
                          </span>
                        </div>
                        <div className="h-2 w-full bg-[#191919]">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: 0.75,
                              delay: idx * 0.08,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            style={{
                              width: `${src.ratio * 100}%`,
                              transformOrigin: "left center",
                            }}
                            className="h-full bg-gradient-to-r from-deep-red to-crimson"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Secondary Borderless Graph: Illustrative Funnel Progression */}
            <div className="border-t border-hairline/70 pt-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-grey">
                    Illustrative Funnel Progression
                  </span>
                  <h5 className="mt-1 font-display text-base font-semibold text-soft-white">
                    Step-by-Step User Flow Narrowing
                  </h5>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-crimson">
                  Qualitative Friction Mapping
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {FUNNEL_STEPS.map((f, i) => (
                  <div
                    key={f.id}
                    className="grid grid-cols-12 items-center gap-3"
                  >
                    <span className="col-span-4 text-xs text-soft-white/90 sm:col-span-4">
                      {f.step}
                    </span>
                    <div className="col-span-5 bg-[#151515] sm:col-span-5">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={ga4InView ? { scaleX: 1 } : { scaleX: 0 }}
                        transition={{
                          duration: 0.85,
                          delay: 0.12 * i,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{
                          width: `${f.widthPct}%`,
                          transformOrigin: "left center",
                        }}
                        className={`h-2.5 ${
                          i === 2
                            ? "bg-crimson shadow-[0_0_12px_rgba(227,38,54,0.4)]"
                            : "bg-[#4A4A4A]"
                        }`}
                      />
                    </div>
                    <span className="col-span-3 text-right font-mono text-[10px] uppercase tracking-[0.1em] text-muted-grey">
                      {f.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-grey/75">
              {evallo.disclaimer}
            </p>
          </div>
        </div>
      </div>

      {/* 3. Stage 02 - SQL (Data Analysis Pipeline) */}
      <div
        ref={sqlRef}
        className="grid grid-cols-1 gap-14 border-b border-hairline/70 py-24 lg:grid-cols-12 lg:gap-16 lg:py-32"
      >
        {/* Visual Data Transformation Left / Editorial Right for asymmetric rhythm */}
        <div className="order-2 relative lg:order-1 lg:col-span-7">
          <div className="border-t border-hairline/70 pt-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline/80 pb-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-crimson">
                  Illustrative Data Pipeline · Raw to Insight
                </span>
                <h5 className="mt-1 font-display text-base font-semibold text-soft-white">
                  Querying Underlying Behaviour Tables
                </h5>
              </div>

              <div className="flex gap-5">
                <button
                  type="button"
                  onClick={() => setSqlMode("raw")}
                  className={`border-b-2 pb-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    sqlMode === "raw"
                      ? "border-crimson text-soft-white"
                      : "border-transparent text-muted-grey hover:text-soft-white"
                  }`}
                >
                  Raw Event Stream
                </button>
                <button
                  type="button"
                  onClick={() => setSqlMode("structured")}
                  className={`border-b-2 pb-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    sqlMode === "structured"
                      ? "border-crimson text-soft-white"
                      : "border-transparent text-muted-grey hover:text-soft-white"
                  }`}
                >
                  Structured Output
                </button>
              </div>
            </div>

            {/* Conceptual SQL Query Strip (Borderless left-rule, no enclosing box) */}
            <div className="mt-6 border-l-2 border-crimson/80 py-1 pl-4 font-mono text-xs leading-relaxed text-soft-white/90">
              <span className="text-crimson">SELECT</span> journey_stage, cohort_source, friction_pattern{" "}
              <span className="text-crimson">FROM</span> product_events{" "}
              <span className="text-crimson">GROUP BY</span> 1, 2;
            </div>

            {/* Animated Table Transition */}
            <div className="mt-5 overflow-x-auto">
              <AnimatePresence mode="wait">
                {sqlMode === "raw" ? (
                  <motion.table
                    key="sql-raw"
                    initial={{ opacity: 0, y: 6 }}
                    animate={sqlInView ? { opacity: 1, y: 0 } : { opacity: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="w-full min-w-[420px] border-collapse text-left font-mono text-xs"
                  >
                    <thead>
                      <tr className="border-b border-hairline text-[10px] uppercase tracking-[0.18em] text-muted-grey">
                        <th className="py-2.5 pr-4">Session</th>
                        <th className="py-2.5 pr-4">Stage</th>
                        <th className="py-2.5 pr-4">Source</th>
                        <th className="py-2.5 pr-4">Event</th>
                        <th className="py-2.5">Signal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SQL_RAW_ROWS.map((r) => (
                        <tr key={r.id} className="border-b border-hairline/40 text-soft-white/85">
                          <td className="py-2.5 pr-4 text-muted-grey">{r.id}</td>
                          <td className="py-2.5 pr-4">{r.stage}</td>
                          <td className="py-2.5 pr-4">{r.source}</td>
                          <td className="py-2.5 pr-4 text-muted-grey">{r.event}</td>
                          <td className="py-2.5">
                            <span
                              className={
                                r.flag === "Friction" ? "text-crimson" : "text-soft-white/80"
                              }
                            >
                              {r.flag}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </motion.table>
                ) : (
                  <motion.table
                    key="sql-structured"
                    initial={{ opacity: 0, y: 6 }}
                    animate={sqlInView ? { opacity: 1, y: 0 } : { opacity: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="w-full min-w-[420px] border-collapse text-left font-mono text-xs"
                  >
                    <thead>
                      <tr className="border-b border-hairline text-[10px] uppercase tracking-[0.18em] text-muted-grey">
                        <th className="py-2.5 pr-4">Grouped Segment</th>
                        <th className="py-2.5 pr-4">Observed Pattern</th>
                        <th className="py-2.5">Product Signal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SQL_STRUCTURED_ROWS.map((r, idx) => (
                        <tr key={r.segment} className="border-b border-hairline/40">
                          <td className="py-3 pr-4 text-soft-white">{r.segment}</td>
                          <td className="py-3 pr-4 text-muted-grey">{r.pattern}</td>
                          <td
                            className={`py-3 ${
                              idx === 0 ? "text-crimson font-semibold" : "text-soft-white/85"
                            }`}
                          >
                            {r.priority}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </motion.table>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-crimson">
            <span>Stage {stageSql.step}</span>
            <span className="h-px w-8 bg-crimson/50" />
            <span className="text-muted-grey">{stageSql.tool}</span>
          </div>

          <h4 className="mt-4 font-display text-2xl font-bold tracking-tight text-soft-white sm:text-4xl">
            {stageSql.title}
          </h4>
          <p className="mt-2 text-sm font-medium text-soft-white/85 sm:text-base">
            {stageSql.headline}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-grey sm:text-base">
            {stageSql.description}
          </p>

          <ul className="mt-8 space-y-3 border-l border-crimson/35 pl-5">
            {stageSql.focusPoints.map((pt) => (
              <li key={pt} className="text-sm text-soft-white/85">
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 4. Stage 03 - Figma (Product Thinking & Wireframe Exploration) */}
      <div
        ref={figmaRef}
        className="grid grid-cols-1 gap-14 py-24 lg:grid-cols-12 lg:gap-16 lg:py-32"
      >
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-crimson">
            <span>Stage {stageFigma.step}</span>
            <span className="h-px w-8 bg-crimson/50" />
            <span className="text-muted-grey">{stageFigma.tool}</span>
          </div>

          <h4 className="mt-4 font-display text-2xl font-bold tracking-tight text-soft-white sm:text-4xl">
            {stageFigma.title}
          </h4>
          <p className="mt-2 text-sm font-medium text-soft-white/85 sm:text-base">
            {stageFigma.headline}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-grey sm:text-base">
            {stageFigma.description}
          </p>

          <ul className="mt-8 space-y-3 border-l border-crimson/35 pl-5">
            {stageFigma.focusPoints.map((pt) => (
              <li key={pt} className="text-sm text-soft-white/85">
                {pt}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-6 border-b border-hairline/70">
            <button
              type="button"
              onClick={() => setFigmaMode("friction")}
              className={`border-b-2 pb-2.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                figmaMode === "friction"
                  ? "border-crimson text-soft-white"
                  : "border-transparent text-muted-grey hover:text-soft-white"
              }`}
            >
              Observed Friction
            </button>
            <button
              type="button"
              onClick={() => setFigmaMode("concept")}
              className={`border-b-2 pb-2.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                figmaMode === "concept"
                  ? "border-crimson text-soft-white"
                  : "border-transparent text-muted-grey hover:text-soft-white"
              }`}
            >
              Figma Concept Exploration
            </button>
          </div>
        </div>

        {/* Open Vector Wireframe Blueprint Canvas (Zero enclosing grey boxes) */}
        <div className="relative lg:col-span-7">
          <div className="border-t border-hairline/70 pt-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline/70 pb-5">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-crimson">
                  Illustrative Wireframe Transformation
                </span>
                <h5 className="mt-1 font-display text-base font-semibold text-soft-white">
                  {figmaMode === "friction"
                    ? "Before: Unstructured Information & Hesitation Points"
                    : "Proposed Concept: Clear Hierarchy & Guided Progression"}
                </h5>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-grey">
                Figma Blueprint View
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={figmaInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-7"
            >
              <AnimatePresence mode="wait">
                {figmaMode === "friction" ? (
                  <motion.div
                    key="wf-friction"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                    className="grid grid-cols-1 gap-8 border-b border-hairline/60 pb-8 sm:grid-cols-3"
                  >
                    <div className="border-l border-dashed border-crimson/60 pl-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-crimson">
                        Friction 01
                      </span>
                      <p className="mt-3 text-xs font-semibold text-soft-white">
                        Overlapping Priorities
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-muted-grey">
                        Competing text density hides the primary next step.
                      </p>
                    </div>
                    <div className="border-l border-dashed border-crimson/60 pl-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-crimson">
                        Friction 02
                      </span>
                      <p className="mt-3 text-xs font-semibold text-soft-white">
                        Ambiguous Step Path
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-muted-grey">
                        Unclear step sequencing stalls core action flow.
                      </p>
                    </div>
                    <div className="border-l border-dashed border-crimson/60 pl-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-crimson">
                        Drop-off Zone
                      </span>
                      <p className="mt-3 text-xs font-semibold text-soft-white">
                        Early Exit Signal
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-muted-grey">
                        Users exit before reaching downstream confirmation.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="wf-concept"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center justify-between border-b border-hairline/70 pb-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-2 w-2 rounded-full transition-colors ${
                            conceptValidated ? "bg-soft-white" : "bg-crimson"
                          }`}
                        />
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-soft-white">
                          {conceptValidated
                            ? "Step Confirmed · Guided Flow Active"
                            : "Step Indicator · Guided Sequence"}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-grey">
                        Concept Wireframe
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-12">
                      <div className="sm:col-span-7">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-crimson">
                          Guided Action Step 01
                        </span>
                        <h6 className="mt-2 font-display text-lg font-semibold text-soft-white">
                          Streamlined Next Step
                        </h6>
                        <p className="mt-2 text-xs leading-relaxed text-muted-grey">
                          Surfaces the primary decision path identified from GA4 behaviour and SQL patterns.
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-4">
                          <button
                            type="button"
                            onClick={() => setConceptValidated((v) => !v)}
                            aria-pressed={conceptValidated}
                            className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] transition-all active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson ${
                              conceptValidated
                                ? "border border-crimson bg-transparent text-soft-white hover:bg-crimson/15"
                                : "bg-crimson text-soft-white hover:bg-deep-red"
                            }`}
                          >
                            <span>
                              {conceptValidated
                                ? "Flow Confirmed · Reset View"
                                : "Clear Primary Action"}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>

                          {conceptValidated && (
                            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-crimson">
                              Step 01 → Step 02 Connected
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col justify-between border-l border-crimson/50 pl-5 sm:col-span-5">
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-crimson">
                            UX Decision Rationale
                          </span>
                          <p className="mt-2 text-xs leading-relaxed text-muted-grey">
                            Separates primary action from secondary options to reduce hesitation flagged in GA4 and SQL.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setConceptValidated(false);
                            setFigmaMode("friction");
                          }}
                          className="mt-4 w-fit border-b border-hairline pb-0.5 text-left font-mono text-[10px] uppercase tracking-[0.14em] text-soft-white/75 transition-colors hover:border-crimson hover:text-soft-white"
                        >
                          Compare Observed Friction
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>

      {/* 5. Stage 04 - Connected Workflow Summary */}
      <div className="border-t border-hairline pt-16">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-crimson">
              Connected Loop
            </span>
            <h4 className="mt-2 font-display text-xl font-bold text-soft-white sm:text-2xl">
              {evallo.workflowLabel}
            </h4>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-muted-grey">
            {evallo.loopSummary}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 border-t border-hairline/60 pt-10 md:grid-cols-3 md:gap-12">
          {evallo.stages.map((st) => (
            <div key={`loop-${st.id}`} className="border-l border-crimson/45 pl-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-crimson">
                Stage {st.step}
              </span>
              <h5 className="mt-1.5 font-display text-base font-semibold text-soft-white">
                {st.title}
              </h5>
              <p className="mt-2 text-sm leading-relaxed text-muted-grey">
                {st.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
