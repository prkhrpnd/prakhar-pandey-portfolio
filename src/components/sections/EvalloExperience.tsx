"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  BarChart3,
  Database,
  Layout,
  ChevronDown,
  ChevronUp,
  Check,
  Play,
} from "lucide-react";
import { siteContent, EvalloStage } from "@/data/content";

const STAGE_ENGAGEMENT_BARS = [
  { id: "b1", stepNum: "01", label: "Entry", heightPct: 92, cue: "Session start" },
  { id: "b2", stepNum: "02", label: "Explore", heightPct: 74, cue: "Feature browse" },
  { id: "b3", stepNum: "03", label: "Core", heightPct: 44, highlight: true, cue: "Friction cluster" },
  { id: "b4", stepNum: "04", label: "Done", heightPct: 32, cue: "Completed flow" },
];

const FUNNEL_STEPS = [
  { id: "f1", stepNum: "01", step: "Entry", widthPct: 100, tag: "Initial Entry" },
  { id: "f2", stepNum: "02", step: "Explore", widthPct: 76, tag: "Active Flow" },
  { id: "f3", stepNum: "03", step: "Core Flow", widthPct: 46, tag: "Primary Drop-Off", highlight: true },
  { id: "f4", stepNum: "04", step: "Complete", widthPct: 34, tag: "Retained" },
];

const TREND_POINTS = [
  { label: "Entry", x: 34, y: 52 },
  { label: "Explore", x: 138, y: 40 },
  { label: "Interact", x: 244, y: 92 },
  { label: "Core", x: 350, y: 120 },
  { label: "Return", x: 448, y: 102 },
];

const SQL_SAMPLE_EVENTS = [
  { userId: "U-101", page: "Checkout", action: "Close Tab", status: "Exited" },
  { userId: "U-102", page: "Landing", action: "Click CTA", status: "Completed" },
  { userId: "U-103", page: "Checkout", action: "Leave Form", status: "Exited" },
  { userId: "U-104", page: "Onboarding", action: "Skip Guide", status: "Exited" },
  { userId: "U-105", page: "Pricing", action: "Start Plan", status: "Completed" },
  { userId: "U-106", page: "Checkout", action: "Back Click", status: "Exited" },
  { userId: "U-107", page: "Onboarding", action: "Back Out", status: "Exited" },
  { userId: "U-108", page: "Pricing", action: "Close Modal", status: "Exited" },
] as const;

const SQL_GROUPED_RESULTS = [
  { page: "Checkout", exits: 3, sharePct: 100, highlight: true, note: "Highest friction" },
  { page: "Onboarding", exits: 2, sharePct: 67, highlight: false, note: "Mid-flow exit" },
  { page: "Pricing", exits: 1, sharePct: 33, highlight: false, note: "Lowest exit" },
] as const;

const FIGMA_GUIDED_OPTIONS = [
  {
    id: "funnels",
    label: "Map Drop-Off Funnel",
    hint: "Highlights multi-step drop-off checkpoints first.",
  },
  {
    id: "cohorts",
    label: "Segment User Journeys",
    hint: "Groups acquisition channels before surfacing friction.",
  },
  {
    id: "wireframes",
    label: "Streamline Primary CTA",
    hint: "Isolates one clear action to lower decision load.",
  },
];

function StageDetailsDrawer({
  stage,
  open,
  onToggle,
}: {
  stage: EvalloStage;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="mt-7">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="inline-flex min-h-[40px] items-center gap-2 border-b border-crimson/70 pb-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-soft-white transition-colors hover:text-crimson focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson"
      >
        <span>{open ? "Hide Details" : "Explore Details"}</span>
        <ChevronDown
          className={`h-4 w-4 text-crimson transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-5 grid grid-cols-1 gap-5 border-l-2 border-crimson/70 pl-5 sm:grid-cols-3 sm:gap-6">
              {stage.details.map((d) => (
                <div key={d.label}>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-crimson">
                    {d.label}
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-soft-white/90 sm:text-base">
                    {d.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function EvalloExperience() {
  const evallo = siteContent.experience.evallo;

  const sectionRef = useRef<HTMLElement>(null);
  const ga4Ref = useRef<HTMLDivElement>(null);
  const sqlRef = useRef<HTMLDivElement>(null);
  const figmaRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const pipelineScale = useTransform(scrollYProgress, [0.06, 0.78], [0.12, 1]);

  const [cardExpanded, setCardExpanded] = useState<boolean>(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [ga4View, setGa4View] = useState<"dashboard" | "curve">("dashboard");
  const [activeGa4Stage, setActiveGa4Stage] = useState<number>(2);
  const [sqlExecuted, setSqlExecuted] = useState<boolean>(false);
  const [activeTrendIdx, setActiveTrendIdx] = useState<number>(2);
  const [figmaMode, setFigmaMode] = useState<"after" | "before">("after");
  const [figmaStep, setFigmaStep] = useState<"entry" | "guided" | "complete">("entry");
  const [selectedOptionId, setSelectedOptionId] = useState<string>("wireframes");

  const selectedOption =
    FIGMA_GUIDED_OPTIONS.find((opt) => opt.id === selectedOptionId) ??
    FIGMA_GUIDED_OPTIONS[0];

  const toggleStage = (id: string) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  const stageAnalytics = evallo.stages[0];
  const stageSql = evallo.stages[1];
  const stageFigma = evallo.stages[2];

  return (
    <article
      ref={sectionRef}
      aria-label={`${evallo.company} - ${evallo.role}`}
      className="mb-28 border-b border-hairline/70 pb-20 sm:mb-36 sm:pb-24"
    >
      {/* Minimal Visual Chapter Header */}
      <div className="mb-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-crimson">
              Internship · {evallo.role}
            </span>
            <h3 className="mt-2 font-display text-4xl font-bold tracking-[-0.025em] text-soft-white sm:text-5xl lg:text-6xl">
              {evallo.company}
            </h3>
          </div>

          {/* Connected Workflow Pill Indicator */}
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
            <span className="inline-flex items-center gap-1.5 text-soft-white">
              <BarChart3 className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
              GA4
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-soft-white">
              <Database className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
              SQL
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-soft-white">
              <Layout className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
              Figma
            </span>
          </div>
        </div>

        <div className="relative mt-7 h-px w-full bg-hairline">
          <motion.div
            style={{ scaleX: pipelineScale, transformOrigin: "left center" }}
            className="h-full w-full bg-gradient-to-r from-crimson via-[#ff5260] to-deep-red shadow-[0_0_16px_rgba(227,38,54,0.4)]"
          />
        </div>
      </div>

      {/* Initial Concise Card View (Preserves Detailed Stages Inside Learn More) */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="border-l-2 border-crimson pl-5">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-crimson">
              Role
            </span>
            <p className="mt-1 font-display text-2xl font-bold text-soft-white sm:text-3xl">
              {evallo.role}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-grey sm:text-[15px]">
              {evallo.shortSummary}
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-hairline/60 py-4">
            <div className="flex items-center gap-2.5">
              <BarChart3 className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
              <span className="font-mono text-xs font-medium text-soft-white/90 sm:text-[13px]">
                <span className="text-crimson">01.</span> GA4 Analytics
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Database className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
              <span className="font-mono text-xs font-medium text-soft-white/90 sm:text-[13px]">
                <span className="text-crimson">02.</span> SQL Extraction
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Layout className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
              <span className="font-mono text-xs font-medium text-soft-white/90 sm:text-[13px]">
                <span className="text-crimson">03.</span> Figma Concepts
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <ArrowRight className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
              <span className="font-mono text-xs font-medium text-soft-white/90 sm:text-[13px]">
                <span className="text-crimson">04.</span> UX Strategy
              </span>
            </div>
          </div>

          <div className="mt-7">
            <button
              type="button"
              onClick={() => setCardExpanded((prev) => !prev)}
              aria-expanded={cardExpanded}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-all active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson sm:text-[13px] ${
                cardExpanded
                  ? "border border-crimson bg-crimson/15 text-soft-white"
                  : "bg-crimson text-soft-white hover:bg-deep-red"
              }`}
            >
              <span>{cardExpanded ? "Show Less" : "Learn More"}</span>
              {cardExpanded ? (
                <ChevronUp className="h-4 w-4 text-crimson" aria-hidden="true" />
              ) : (
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Visual Product Strategy Loop Diagram */}
        <div className="border-l border-hairline/70 pl-0 lg:col-span-7 lg:pl-8">
          <div className="bg-[#0B0B0B]/70 p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em]">
              <span className="text-muted-grey">Data-to-Design Strategy Workflow</span>
              <span className="text-crimson">GA4 → SQL → Figma</span>
            </div>

            <svg
              viewBox="0 0 420 154"
              className="h-auto w-full overflow-visible"
              role="img"
              aria-label="Product strategy loop connecting Google Analytics 4 user behaviour analysis, SQL query extraction, and Figma interface design"
            >
              <defs>
                <radialGradient id="evallo-core-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#E32636" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#E32636" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="210" cy="78" r="56" fill="url(#evallo-core-glow)" />

              <line x1="68" y1="64" x2="210" y2="64" stroke="#E32636" strokeWidth="1.6" />
              <line x1="210" y1="64" x2="352" y2="64" stroke="#E32636" strokeWidth="1.6" />
              <path
                d="M 352 64 C 352 126, 68 126, 68 64"
                fill="none"
                stroke="#333333"
                strokeDasharray="4 4"
                strokeWidth="1.4"
              />

              <circle cx="68" cy="64" r="7" fill="#F5F3F0" stroke="#E32636" strokeWidth="2" />
              <text
                x="68"
                y="42"
                textAnchor="middle"
                fill="#F5F3F0"
                fontSize="12"
                fontWeight="600"
                fontFamily="var(--font-inter), system-ui, sans-serif"
              >
                GA4
              </text>
              <text
                x="68"
                y="92"
                textAnchor="middle"
                fill="#A6A6A6"
                fontSize="10.5"
                fontFamily="var(--font-inter), system-ui, sans-serif"
              >
                Understand Users
              </text>

              <circle cx="210" cy="64" r="8" fill="#E32636" />
              <text
                x="210"
                y="42"
                textAnchor="middle"
                fill="#F5F3F0"
                fontSize="12"
                fontWeight="600"
                fontFamily="var(--font-inter), system-ui, sans-serif"
              >
                SQL
              </text>
              <text
                x="210"
                y="92"
                textAnchor="middle"
                fill="#A6A6A6"
                fontSize="10.5"
                fontFamily="var(--font-inter), system-ui, sans-serif"
              >
                Extract Insights
              </text>

              <circle cx="352" cy="64" r="7" fill="#F5F3F0" stroke="#E32636" strokeWidth="2" />
              <text
                x="352"
                y="42"
                textAnchor="middle"
                fill="#F5F3F0"
                fontSize="12"
                fontWeight="600"
                fontFamily="var(--font-inter), system-ui, sans-serif"
              >
                Figma
              </text>
              <text
                x="352"
                y="92"
                textAnchor="middle"
                fill="#A6A6A6"
                fontSize="10.5"
                fontFamily="var(--font-inter), system-ui, sans-serif"
              >
                Design Concepts
              </text>

              <text
                x="210"
                y="132"
                textAnchor="middle"
                fill="#E32636"
                fontSize="10.5"
                fontWeight="600"
                fontFamily="var(--font-inter), system-ui, sans-serif"
              >
                Continuous Product Strategy Loop
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* Existing Detailed Stages Preserved Inside Learn More */}
      <AnimatePresence initial={false}>
        {cardExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-12 border-t border-crimson/45 pt-12">

      {/* STAGE 1: GA4 Visual Dashboard */}
      <div ref={ga4Ref} className="border-b border-hairline/70 pb-16 lg:pb-24">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BarChart3 className="h-5 w-5 text-crimson" aria-hidden="true" />
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-crimson">
                Stage {stageAnalytics.step} · {stageAnalytics.tool}
              </span>
              <h4 className="font-display text-2xl font-bold text-soft-white sm:text-3xl">
                {stageAnalytics.title}
              </h4>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setGa4View("dashboard")}
              className={`border-b-2 pb-1 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                ga4View === "dashboard"
                  ? "border-crimson text-soft-white"
                  : "border-transparent text-muted-grey hover:text-soft-white"
              }`}
            >
              Bars & Funnel
            </button>
            <button
              type="button"
              onClick={() => setGa4View("curve")}
              className={`border-b-2 pb-1 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                ga4View === "curve"
                  ? "border-crimson text-soft-white"
                  : "border-transparent text-muted-grey hover:text-soft-white"
              }`}
            >
              Pattern Trace
            </button>
          </div>
        </div>

        {/* Indicator Tiles (Icons + Short Labels Only) */}
        <div className="mb-8 grid grid-cols-3 gap-4 border-y border-hairline/60 py-4">
          {stageAnalytics.focusPoints.map((pt, i) => (
            <div key={pt} className="flex items-center gap-2.5">
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  i === 2 ? "bg-crimson shadow-[0_0_8px_#E32636]" : "bg-soft-white/70"
                }`}
              />
              <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-soft-white sm:text-sm">
                {pt}
              </span>
            </div>
          ))}
        </div>

        {/* Visual Analytics Dashboard */}
        <AnimatePresence mode="wait">
          {ga4View === "dashboard" ? (
            <motion.div
              key="ga4-bars"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28 }}
            >
              {/* Synchronized Interactive Stage Strip */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-hairline/50 pb-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.12em]">
                  <span className="text-muted-grey">Synced View:</span>
                  {FUNNEL_STEPS.map((stageItem, idx) => {
                    const isActive = activeGa4Stage === idx;
                    return (
                      <div key={stageItem.id} className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveGa4Stage(idx)}
                          className={`px-2 py-0.5 transition-colors ${
                            isActive
                              ? "border-b-2 border-crimson font-semibold text-soft-white"
                              : "text-muted-grey hover:text-soft-white"
                          }`}
                        >
                          {stageItem.stepNum} · {stageItem.step}
                        </button>
                        {idx < FUNNEL_STEPS.length - 1 && (
                          <ArrowRight className="h-3 w-3 text-crimson/70" aria-hidden="true" />
                        )}
                      </div>
                    );
                  })}
                </div>
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted-grey">
                  Illustrative Sample
                </span>
              </div>

              <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
                {/* Bar Chart */}
                <div className="lg:col-span-6">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-soft-white sm:text-sm">
                      Stage Engagement
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-crimson">
                      {STAGE_ENGAGEMENT_BARS[activeGa4Stage]?.cue}
                    </span>
                  </div>

                  <div className="relative mt-5 flex h-44 items-end justify-between gap-4 border-b border-hairline/80 px-2 pb-3">
                    {/* Subtle depth baseline guides */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-3 bottom-9 flex flex-col justify-between"
                    >
                      <div className="border-t border-dashed border-hairline/35" />
                      <div className="border-t border-dashed border-hairline/35" />
                      <div className="border-t border-dashed border-hairline/35" />
                    </div>

                    {STAGE_ENGAGEMENT_BARS.map((bar, idx) => {
                      const isActive = activeGa4Stage === idx;
                      return (
                        <button
                          key={bar.id}
                          type="button"
                          onMouseEnter={() => setActiveGa4Stage(idx)}
                          onFocus={() => setActiveGa4Stage(idx)}
                          onClick={() => setActiveGa4Stage(idx)}
                          className="group relative z-10 flex flex-1 flex-col items-center gap-2 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson"
                        >
                          <div className="relative flex h-32 w-full items-end justify-center">
                            {bar.highlight && (
                              <span
                                aria-hidden="true"
                                className="absolute -top-1 h-2 w-2 animate-pulse rounded-full bg-crimson shadow-[0_0_10px_#E32636]"
                              />
                            )}
                            <motion.div
                              initial={{ scaleY: 0 }}
                              animate={{ scaleY: 1 }}
                              transition={{ duration: 0.65, delay: idx * 0.08 }}
                              style={{
                                height: `${bar.heightPct}%`,
                                transformOrigin: "bottom",
                              }}
                              className={`relative w-9 transition-all duration-300 sm:w-11 ${
                                bar.highlight
                                  ? "bg-crimson shadow-[0_0_20px_rgba(227,38,54,0.48)]"
                                  : isActive
                                  ? "bg-soft-white/80 shadow-[0_0_14px_rgba(245,243,240,0.22)]"
                                  : "bg-[#2C2C2C] group-hover:bg-[#424242]"
                              }`}
                            >
                              <span
                                className={`absolute inset-x-0 top-0 h-[2px] ${
                                  bar.highlight || isActive ? "bg-soft-white" : "bg-soft-white/30"
                                }`}
                              />
                            </motion.div>
                          </div>
                          <span
                            className={`font-mono text-xs transition-colors sm:text-[13px] ${
                              isActive
                                ? bar.highlight
                                  ? "font-semibold text-crimson"
                                  : "font-semibold text-soft-white"
                                : "text-muted-grey group-hover:text-soft-white"
                            }`}
                          >
                            {bar.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Connected Tapered Journey Funnel */}
                <div className="lg:col-span-6 lg:border-l lg:border-hairline/60 lg:pl-8">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-soft-white sm:text-sm">
                      Journey Funnel
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-crimson">
                      Drop-Off Identified
                    </span>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    {FUNNEL_STEPS.map((f, i) => {
                      const isActive = activeGa4Stage === i;
                      return (
                        <div key={f.id}>
                          <button
                            type="button"
                            onMouseEnter={() => setActiveGa4Stage(i)}
                            onFocus={() => setActiveGa4Stage(i)}
                            onClick={() => setActiveGa4Stage(i)}
                            className="w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson"
                          >
                            <div className="mb-1 flex items-center justify-between font-mono text-xs uppercase tracking-[0.1em]">
                              <span
                                className={`transition-colors ${
                                  isActive ? "font-semibold text-soft-white" : "text-soft-white/80"
                                }`}
                              >
                                {f.stepNum} · {f.step}
                              </span>
                              <span className={f.highlight ? "font-semibold text-crimson" : "text-muted-grey"}>
                                {f.tag}
                              </span>
                            </div>

                            {/* Symmetrical Centered Funnel Tier */}
                            <div className="flex h-6 w-full items-center justify-center bg-[#121212]/90 px-1">
                              <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 0.7, delay: 0.1 * i }}
                                style={{
                                  width: `${f.widthPct}%`,
                                  transformOrigin: "center",
                                }}
                                className={`relative h-3.5 transition-all duration-300 ${
                                  f.highlight
                                    ? "bg-crimson shadow-[0_0_16px_rgba(227,38,54,0.4)]"
                                    : isActive
                                    ? "bg-soft-white/80"
                                    : "bg-[#3C3C3C]"
                                }`}
                              />
                            </div>
                          </button>

                          {i === 1 && (
                            <div className="my-1.5 flex items-center justify-center gap-2">
                              <span className="h-px flex-1 border-t border-dashed border-crimson/40" />
                              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-crimson">
                                Steepest Contraction
                              </span>
                              <span className="h-px flex-1 border-t border-dashed border-crimson/40" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="ga4-curve"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28 }}
            >
              <svg
                viewBox="0 0 480 165"
                className="h-auto w-full max-w-2xl overflow-visible"
                role="img"
                aria-label="Illustrative user behaviour pattern curve"
              >
                <defs>
                  <linearGradient id="evallo-area-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#E32636" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#E32636" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[32, 68, 104, 136].map((y) => (
                  <line key={y} x1="20" y1={y} x2="465" y2={y} stroke="#222222" strokeWidth="1" />
                ))}
                <path
                  d="M 34 52 C 86 44, 92 40, 138 40 C 188 40, 198 84, 244 92 C 296 101, 305 120, 350 120 C 396 120, 412 108, 448 102 L 448 136 L 34 136 Z"
                  fill="url(#evallo-area-fill)"
                />
                <motion.path
                  d="M 34 52 C 86 44, 92 40, 138 40 C 188 40, 198 84, 244 92 C 296 101, 305 120, 350 120 C 396 120, 412 108, 448 102"
                  fill="none"
                  stroke="#E32636"
                  strokeWidth="2.2"
                  pathLength={1}
                  strokeDasharray="1"
                  initial={{ strokeDashoffset: 1 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 0.85 }}
                />
                {TREND_POINTS.map((pt, i) => {
                  const selected = activeTrendIdx === i;
                  return (
                    <g key={pt.label} className="cursor-pointer" onClick={() => setActiveTrendIdx(i)}>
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
                        y="156"
                        textAnchor="middle"
                        fill={selected ? "#F5F3F0" : "#8F8F8F"}
                        fontSize="11.5"
                        fontFamily="var(--font-inter), system-ui, sans-serif"
                      >
                        {pt.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Collapsed-by-default Explore Details */}
        <StageDetailsDrawer
          stage={stageAnalytics}
          open={Boolean(expanded[stageAnalytics.id])}
          onToggle={() => toggleStage(stageAnalytics.id)}
        />
      </div>

      {/* STAGE 2: Interactive SQL Drop-Off Analysis Demo */}
      <div ref={sqlRef} className="border-b border-hairline/70 py-16 lg:py-24">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Database className="h-5 w-5 text-crimson" aria-hidden="true" />
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-crimson">
                Stage {stageSql.step} · {stageSql.tool}
              </span>
              <h4 className="font-display text-2xl font-bold text-soft-white sm:text-3xl">
                {stageSql.title}
              </h4>
            </div>
          </div>

          {/* 4-Step Visual Flow */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.11em] sm:text-sm">
            <span className="text-soft-white">Raw User Data</span>
            <ArrowRight className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
            <span className="text-soft-white">SQL Filtering</span>
            <ArrowRight className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
            <span className={sqlExecuted ? "font-semibold text-soft-white" : "text-muted-grey"}>
              Grouped Results
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
            <span className={sqlExecuted ? "font-semibold text-crimson" : "text-muted-grey"}>
              Insights
            </span>
          </div>
        </div>

        {/* Scenario Context & Illustrative Sample Notice */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-y border-hairline/60 py-3">
          <span className="text-sm font-medium text-soft-white sm:text-base">
            Scenario: <span className="text-crimson">Understanding Where Users Drop Off</span>
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-grey">
            Illustrative Sample Dataset
          </span>
        </div>

        {/* Dataset + SQL Query Workspace */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: Sample User Activity Dataset */}
          <div className="border-l border-hairline pl-4 sm:pl-5 lg:col-span-6">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-soft-white sm:text-sm">
                Raw User Data · user_events
              </span>
              <span className="font-mono text-xs text-muted-grey">
                {sqlExecuted ? "6 Exited · 2 Completed" : "8 Sample Rows"}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left font-mono text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-hairline text-muted-grey">
                    <th className="py-2 pr-3 font-medium">User ID</th>
                    <th className="py-2 pr-3 font-medium">Page Visited</th>
                    <th className="py-2 pr-3 font-medium">Action</th>
                    <th className="py-2 font-medium">Session Status</th>
                  </tr>
                </thead>
                <tbody>
                  {SQL_SAMPLE_EVENTS.map((row) => {
                    const isExited = row.status === "Exited";
                    return (
                      <tr
                        key={row.userId}
                        className={`border-b border-hairline/40 transition-all duration-300 ${
                          sqlExecuted
                            ? isExited
                              ? "bg-crimson/10 text-soft-white"
                              : "opacity-35 text-muted-grey"
                            : "text-soft-white/85"
                        }`}
                      >
                        <td className="py-2 pr-3 text-muted-grey">{row.userId}</td>
                        <td className="py-2 pr-3 font-medium">{row.page}</td>
                        <td className="py-2 pr-3 text-muted-grey">{row.action}</td>
                        <td
                          className={`py-2 font-semibold ${
                            isExited ? "text-crimson" : "text-soft-white/75"
                          }`}
                        >
                          {row.status}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: Readable SQL Query + Run Query Action */}
          <div className="border-l-2 border-crimson bg-[#0C0C0C]/90 py-5 pl-5 pr-5 lg:col-span-6">
            <div className="mb-3 flex items-center justify-between border-b border-hairline/60 pb-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-crimson" />
                <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
                <span className="ml-2 font-mono text-xs text-muted-grey sm:text-sm">
                  drop_off_analysis.sql
                </span>
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted-grey">
                SQL Query
              </span>
            </div>

            <pre className="overflow-x-auto font-mono text-[15px] leading-relaxed text-soft-white/95 sm:text-base">
              <span className="text-crimson">SELECT</span> page_visited,{" "}
              <span className="text-crimson">COUNT</span>(*) <span className="text-crimson">AS</span> exits{"\n"}
              <span className="text-crimson">FROM</span> user_events{"\n"}
              <span className="text-crimson">WHERE</span> session_status ={" "}
              <span className="text-crimson">&apos;Exited&apos;</span>{"\n"}
              <span className="text-crimson">GROUP BY</span> page_visited{"\n"}
              <span className="text-crimson">ORDER BY</span> exits <span className="text-crimson">DESC</span>;
            </pre>

            <p className="mt-4 border-t border-hairline/50 pt-3 text-sm leading-relaxed text-muted-grey sm:text-[15px]">
              Filters for exited sessions and counts incomplete journeys by page to identify the biggest drop-off step.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setSqlExecuted(true)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-all active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson sm:text-[13px] ${
                  sqlExecuted
                    ? "border border-crimson bg-crimson/15 text-soft-white"
                    : "bg-crimson text-soft-white hover:bg-deep-red"
                }`}
              >
                {sqlExecuted ? (
                  <Check className="h-4 w-4 text-crimson" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                )}
                <span>{sqlExecuted ? "Query Executed" : "Run Query"}</span>
              </button>

              {sqlExecuted && (
                <button
                  type="button"
                  onClick={() => setSqlExecuted(false)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 border-b border-hairline pb-1 font-mono text-xs uppercase tracking-[0.14em] text-muted-grey transition-colors hover:border-soft-white hover:text-soft-white sm:text-[13px]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Query Output: Grouped Results Table + Exits Bar Chart */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            {!sqlExecuted ? (
              <motion.div
                key="sql-pending"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-start justify-between gap-3 border-l-2 border-dashed border-hairline pl-5 py-4 sm:flex-row sm:items-center"
              >
                <p className="text-sm text-muted-grey sm:text-[15px]">
                  Click <span className="font-semibold text-soft-white">Run Query</span> to filter{" "}
                  <span className="font-mono text-crimson">&apos;Exited&apos;</span> sessions from the sample dataset and view the grouped exits table and chart.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="sql-results"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="border-t border-crimson/50 pt-7"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Grouped Results Table */}
                  <div className="border-l-2 border-crimson pl-5 lg:col-span-5">
                    <div className="mb-3 flex items-baseline justify-between">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-crimson sm:text-sm">
                        Grouped Results
                      </span>
                      <span className="font-mono text-xs text-muted-grey">
                        3 Pages · Sample Output
                      </span>
                    </div>

                    <table className="w-full border-collapse text-left font-mono text-sm">
                      <thead>
                        <tr className="border-b border-hairline text-xs uppercase tracking-[0.1em] text-muted-grey">
                          <th className="py-2 pr-4 font-medium">page_visited</th>
                          <th className="py-2 pr-4 font-medium">exits</th>
                          <th className="py-2 font-medium">Signal</th>
                        </tr>
                      </thead>
                      <tbody>
                        {SQL_GROUPED_RESULTS.map((res) => (
                          <tr
                            key={res.page}
                            className="border-b border-hairline/40 text-soft-white"
                          >
                            <td className="py-2.5 pr-4 font-semibold">{res.page}</td>
                            <td
                              className={`py-2.5 pr-4 font-bold ${
                                res.highlight ? "text-crimson" : "text-soft-white"
                              }`}
                            >
                              {res.exits}
                            </td>
                            <td className="py-2.5 text-xs text-muted-grey sm:text-sm">
                              {res.note}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Corresponding Bar Chart */}
                  <div className="lg:col-span-7">
                    <div className="mb-4 flex items-baseline justify-between">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-soft-white sm:text-sm">
                        Exits by Page Visited
                      </span>
                      <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted-grey">
                        Illustrative Sample Counts
                      </span>
                    </div>

                    <div className="space-y-4">
                      {SQL_GROUPED_RESULTS.map((res, idx) => (
                        <div key={res.page}>
                          <div className="mb-1.5 flex items-baseline justify-between font-mono text-xs sm:text-sm">
                            <span className="font-semibold text-soft-white">{res.page}</span>
                            <span className={res.highlight ? "font-semibold text-crimson" : "text-muted-grey"}>
                              {res.exits} {res.exits === 1 ? "exit" : "exits"}
                            </span>
                          </div>
                          <div className="h-3 w-full bg-[#181818]">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: 0.55, delay: idx * 0.08 }}
                              style={{
                                width: `${res.sharePct}%`,
                                transformOrigin: "left center",
                              }}
                              className={`h-full ${
                                res.highlight
                                  ? "bg-crimson shadow-[0_0_12px_rgba(227,38,54,0.45)]"
                                  : "bg-[#4A4A4A]"
                              }`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Key Takeaway */}
                    <p className="mt-5 border-l-2 border-crimson/70 pl-3.5 text-sm leading-relaxed text-soft-white/90 sm:text-[15px]">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-crimson sm:text-[13px]">
                        Insight:{" "}
                      </span>
                      In this sample dataset, <span className="font-semibold">Checkout</span> records the highest exit count (3 of 6 exits), pinpointing where user-flow simplification in Stage 3 is focused.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Collapsed-by-default Explore Details */}
        <StageDetailsDrawer
          stage={stageSql}
          open={Boolean(expanded[stageSql.id])}
          onToggle={() => toggleStage(stageSql.id)}
        />
      </div>

      {/* STAGE 3: Figma Interactive 3-Stage Product Design Prototype */}
      <div ref={figmaRef} className="pt-16 lg:pt-24">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Layout className="h-5 w-5 text-crimson" aria-hidden="true" />
            <div>
              <span className="font-mono text-[13px] uppercase tracking-[0.2em] text-crimson sm:text-sm">
                Stage {stageFigma.step} · {stageFigma.tool}
              </span>
              <h4 className="font-display text-2xl font-bold text-soft-white sm:text-3xl">
                {stageFigma.title}
              </h4>
            </div>
          </div>

          <div className="flex gap-6">
            <button
              type="button"
              onClick={() => setFigmaMode("after")}
              className={`border-b-2 pb-1.5 font-mono text-[13px] uppercase tracking-[0.14em] transition-colors sm:text-sm ${
                figmaMode === "after"
                  ? "border-crimson text-soft-white"
                  : "border-transparent text-muted-grey hover:text-soft-white"
              }`}
            >
              Interactive Prototype
            </button>
            <button
              type="button"
              onClick={() => setFigmaMode("before")}
              className={`border-b-2 pb-1.5 font-mono text-[13px] uppercase tracking-[0.14em] transition-colors sm:text-sm ${
                figmaMode === "before"
                  ? "border-crimson text-soft-white"
                  : "border-transparent text-muted-grey hover:text-soft-white"
              }`}
            >
              Before · Friction
            </button>
          </div>
        </div>

        {/* Clickable Interactive Stage Flow Indicator (Entry -> Guided Step -> Complete) */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-hairline/70 py-3.5">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[13px] uppercase tracking-[0.14em] sm:text-sm">
            {(
              [
                { id: "entry", label: "01 · Entry" },
                { id: "guided", label: "02 · Guided Step" },
                { id: "complete", label: "03 · Complete" },
              ] as const
            ).map((s, idx) => {
              const isCurrent = figmaMode === "after" && figmaStep === s.id;
              return (
                <div key={s.id} className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setFigmaMode("after");
                      setFigmaStep(s.id);
                    }}
                    aria-current={isCurrent ? "step" : undefined}
                    className={`border-b-2 pb-0.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson ${
                      isCurrent
                        ? "border-crimson font-semibold text-soft-white"
                        : "border-transparent text-muted-grey hover:text-soft-white"
                    }`}
                  >
                    {s.label}
                  </button>
                  {idx < 2 && <ArrowRight className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />}
                </div>
              );
            })}
          </div>

          <span className="font-mono text-[13px] uppercase tracking-[0.14em] text-muted-grey sm:text-sm">
            Design Concept Prototype
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45 }}
        >
          <AnimatePresence mode="wait">
            {figmaMode === "before" ? (
              <motion.div
                key="wf-before"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 gap-8 sm:grid-cols-3"
              >
                <div className="border-l border-dashed border-crimson/60 pl-5">
                  <span className="font-mono text-[13px] font-semibold uppercase text-crimson sm:text-sm">
                    Clutter
                  </span>
                  <div className="mt-3 flex gap-2">
                    <div className="h-6 w-20 bg-[#2A2A2A]" />
                    <div className="h-6 w-20 bg-[#2A2A2A]" />
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-grey sm:text-base">
                    Equal-weight actions compete for attention.
                  </p>
                </div>
                <div className="border-l border-dashed border-crimson/60 pl-5">
                  <span className="font-mono text-[13px] font-semibold uppercase text-crimson sm:text-sm">
                    Ambiguity
                  </span>
                  <div className="mt-3 h-2.5 w-28 bg-[#2A2A2A]" />
                  <div className="mt-2 h-2.5 w-20 bg-[#202020]" />
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-grey sm:text-base">
                    No clear step progression indicator.
                  </p>
                </div>
                <div className="border-l border-dashed border-crimson/60 pl-5">
                  <span className="font-mono text-[13px] font-semibold uppercase text-crimson sm:text-sm">
                    Drop-Off
                  </span>
                  <div className="mt-3 h-6 w-28 border-b border-crimson/60 bg-crimson/10" />
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-grey sm:text-base">
                    Users exit before completing the flow.
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="wf-after-interactive"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12"
              >
                {/* Interactive 3-Stage Prototype Canvas */}
                <div className="border-l-2 border-crimson bg-[#0C0C0C]/70 py-5 pl-6 pr-5 lg:col-span-8">
                  <AnimatePresence mode="wait">
                    {figmaStep === "entry" && (
                      <motion.div
                        key="proto-entry"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.22 }}
                      >
                        <div className="flex items-center justify-between border-b border-hairline/60 pb-3">
                          <span className="font-mono text-[13px] uppercase tracking-[0.16em] text-crimson sm:text-sm">
                            Stage A · Entry Screen
                          </span>
                          <span className="font-mono text-[13px] text-muted-grey sm:text-sm">
                            Step 1 / 3
                          </span>
                        </div>

                        <h5 className="mt-4 font-display text-xl font-bold text-soft-white sm:text-2xl">
                          Focus User Flow Discovery
                        </h5>
                        <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-muted-grey sm:text-base">
                          Single starting cue reduces landing friction before user decision-making.
                        </p>

                        <div className="mt-6">
                          <button
                            type="button"
                            onClick={() => setFigmaStep("guided")}
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-crimson px-6 py-2.5 font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-soft-white transition-all hover:bg-deep-red active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson"
                          >
                            <span>Start Guided Flow</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {figmaStep === "guided" && (
                      <motion.div
                        key="proto-guided"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.22 }}
                      >
                        <div className="flex items-center justify-between border-b border-hairline/60 pb-3">
                          <span className="font-mono text-[13px] uppercase tracking-[0.16em] text-crimson sm:text-sm">
                            Stage B · Guided Decision
                          </span>
                          <span className="font-mono text-[13px] text-muted-grey sm:text-sm">
                            Step 2 / 3
                          </span>
                        </div>

                        <h5 className="mt-4 font-display text-xl font-bold text-soft-white sm:text-2xl">
                          Choose Primary UX Priority
                        </h5>

                        {/* Selectable Interactive Options */}
                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                          {FIGMA_GUIDED_OPTIONS.map((opt) => {
                            const active = selectedOptionId === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setSelectedOptionId(opt.id)}
                                aria-pressed={active}
                                className={`flex flex-col items-start border-l-2 py-2.5 pl-3.5 pr-2 text-left transition-all ${
                                  active
                                    ? "border-crimson bg-crimson/10 text-soft-white"
                                    : "border-hairline text-muted-grey hover:border-soft-white/40 hover:text-soft-white"
                                }`}
                              >
                                <span className="text-[15px] font-semibold sm:text-base">{opt.label}</span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Live Interface Response */}
                        <p className="mt-4 border-t border-hairline/50 pt-3 text-[15px] leading-relaxed text-soft-white/90 sm:text-base">
                          <span className="font-mono text-[13px] uppercase tracking-[0.12em] text-crimson">
                            Preview:{" "}
                          </span>
                          {selectedOption.hint}
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-4">
                          <button
                            type="button"
                            onClick={() => setFigmaStep("entry")}
                            className="inline-flex min-h-[42px] items-center gap-2 border-b border-hairline pb-1 font-mono text-[13px] uppercase tracking-[0.14em] text-muted-grey transition-colors hover:border-soft-white hover:text-soft-white"
                          >
                            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Back</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setFigmaStep("complete")}
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-crimson px-6 py-2.5 font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-soft-white transition-all hover:bg-deep-red active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson"
                          >
                            <span>Continue</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {figmaStep === "complete" && (
                      <motion.div
                        key="proto-complete"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.22 }}
                      >
                        <div className="flex items-center justify-between border-b border-hairline/60 pb-3">
                          <span className="font-mono text-[13px] uppercase tracking-[0.16em] text-crimson sm:text-sm">
                            Stage C · Flow Complete
                          </span>
                          <span className="font-mono text-[13px] text-muted-grey sm:text-sm">
                            Step 3 / 3
                          </span>
                        </div>

                        <div className="mt-4 flex items-center gap-3">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-crimson bg-crimson/15">
                            <Check className="h-4 w-4 text-crimson" aria-hidden="true" />
                          </span>
                          <h5 className="font-display text-xl font-bold text-soft-white sm:text-2xl">
                            Guided Path Confirmed
                          </h5>
                        </div>

                        <p className="mt-3 text-[15px] leading-relaxed text-soft-white/90 sm:text-base">
                          Selected concept focus:{" "}
                          <span className="font-semibold text-crimson">
                            {selectedOption.label}
                          </span>
                        </p>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-muted-grey sm:text-base">
                          {selectedOption.hint}
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-5">
                          <button
                            type="button"
                            onClick={() => setFigmaStep("guided")}
                            className="inline-flex min-h-[42px] items-center gap-2 border-b border-hairline pb-1 font-mono text-[13px] uppercase tracking-[0.14em] text-muted-grey transition-colors hover:border-soft-white hover:text-soft-white"
                          >
                            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Back</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setSelectedOptionId("wireframes");
                              setFigmaStep("entry");
                            }}
                            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-crimson px-5 py-2 font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-soft-white transition-colors hover:bg-crimson/15 active:scale-[0.98]"
                          >
                            <RotateCcw className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                            <span>Restart Experience</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* UX Decision Principles Sidebar */}
                <div className="space-y-5 border-l border-hairline pl-5 lg:col-span-4">
                  <div>
                    <span className="font-mono text-[13px] uppercase tracking-[0.14em] text-crimson sm:text-sm">
                      UX Focus 01
                    </span>
                    <p className="mt-1 text-[15px] font-semibold text-soft-white sm:text-base">
                      Clear Primary Action
                    </p>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted-grey sm:text-base">
                      Single decisive button per screen.
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-[13px] uppercase tracking-[0.14em] text-crimson sm:text-sm">
                      UX Focus 02
                    </span>
                    <p className="mt-1 text-[15px] font-semibold text-soft-white sm:text-base">
                      Immediate Selection Feedback
                    </p>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted-grey sm:text-base">
                      Choices adapt downstream state cleanly.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Collapsed-by-default Explore Details */}
        <StageDetailsDrawer
          stage={stageFigma}
          open={Boolean(expanded[stageFigma.id])}
          onToggle={() => toggleStage(stageFigma.id)}
        />
      </div>

              <div className="mt-10">
                <button
                  type="button"
                  onClick={() => setCardExpanded(false)}
                  className="inline-flex min-h-[40px] items-center gap-2 border-b border-crimson/70 pb-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-soft-white transition-colors hover:text-crimson focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson"
                >
                  <ChevronUp className="h-4 w-4 text-crimson" aria-hidden="true" />
                  <span>Close Details</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
