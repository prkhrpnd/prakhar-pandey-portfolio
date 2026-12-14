"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ChevronUp,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Layout,
  LineChart,
  MailCheck,
  RefreshCw,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { siteContent } from "@/data/content";

const PILLAR_ICONS = [Cpu, TrendingUp, Layout, Sparkles] as const;

const LOOP_NODES = [
  { label: "Candidate Data", x: 64, y: 42 },
  { label: "AI Automation", x: 204, y: 28 },
  { label: "Growth & Reach", x: 344, y: 42 },
  { label: "Product UX", x: 274, y: 118 },
  { label: "Engagement", x: 134, y: 118 },
] as const;

const WORKFLOW_A_STEPS = [
  { id: "data", step: "01", label: "Candidate Data", sub: "Structured & organised", icon: Database },
  { id: "seg", step: "02", label: "Segmentation", sub: "Process gaps mapped", icon: GitBranch },
  { id: "comms", step: "03", label: "Personalised Comms", sub: "Targeted outreach", icon: MailCheck },
  { id: "ai", step: "04", label: "AI Follow-Ups", sub: "Automated workflows", icon: Cpu },
] as const;

const GROWTH_SEGMENTS = [
  "Fresh Graduates",
  "Placement Aspirants",
  "Working Professionals",
] as const;

const GROWTH_JOURNEY = [
  { label: "Targeted Campaigns", sub: "Acquisition & visibility" },
  { label: "Personalised Landing", sub: "Segment-tailored entry" },
  { label: "Discovery → Purchase", sub: "Conversion journey" },
] as const;

const PRODUCT_CYCLE_STEPS = [
  {
    id: "workflows",
    step: "01",
    label: "Workflows & Pain Points",
    note: "Analysing product friction across user steps.",
    icon: Search,
  },
  {
    id: "pricing",
    step: "02",
    label: "Pricing Clarity",
    note: "Improving service transparency and plan structure.",
    icon: Layers,
  },
  {
    id: "research",
    step: "03",
    label: "UX Proposals",
    note: "Researching product problems and solution ideas.",
    icon: Target,
  },
  {
    id: "wireframes",
    step: "04",
    label: "Wireframes & Prototypes",
    note: "Translating improvements into interface concepts.",
    icon: Layout,
  },
  {
    id: "metrics",
    step: "05",
    label: "Dev Sync & Metrics",
    note: "Coordinating with developers and tracking metrics.",
    icon: LineChart,
  },
] as const;

const IMPACT_DRIVERS = [
  { label: "Operational Efficiency", sub: "Data, tech & AI leverage" },
  { label: "Personalised Experience", sub: "Candidate-centric touchpoints" },
  { label: "User Engagement", sub: "Stronger product interaction" },
  { label: "Conversion Opportunities", sub: "Streamlined decision paths" },
] as const;

export default function InterviewBuddyExperience() {
  const ib = siteContent.experience.interviewBuddy;
  const sectionRef = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState<boolean>(false);
  const [activeCycleIdx, setActiveCycleIdx] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const dividerScale = useTransform(scrollYProgress, [0.05, 0.72], [0.16, 1]);

  return (
    <article
      ref={sectionRef}
      aria-label={`${ib.company} - ${ib.role}`}
      className="mb-28 border-b border-hairline/70 pb-20 sm:mb-36 sm:pb-24"
    >
      {/* Minimal Architectural Header */}
      <div className="mb-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-crimson">
              {ib.employmentType} · {ib.role}
            </span>
            <h3 className="mt-2 font-display text-4xl font-bold tracking-[-0.025em] text-soft-white sm:text-5xl lg:text-6xl">
              {ib.company}
            </h3>
          </div>

          {/* Connected Pillars Indicator */}
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
            {ib.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? Sparkles;
              return (
                <span key={pillar} className="inline-flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-soft-white">
                    <Icon className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                    {pillar}
                  </span>
                  {idx < ib.pillars.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                  )}
                </span>
              );
            })}
          </div>
        </div>

        <div className="relative mt-7 h-px w-full bg-hairline">
          <motion.div
            style={{ scaleX: dividerScale, transformOrigin: "left center" }}
            className="h-full w-full bg-gradient-to-r from-crimson via-[#ff5260] to-deep-red shadow-[0_0_16px_rgba(227,38,54,0.4)]"
          />
        </div>
      </div>

      {/* Initial Concise Card View */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="border-l-2 border-crimson pl-5">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-crimson">
              Role
            </span>
            <p className="mt-1 font-display text-2xl font-bold text-soft-white sm:text-3xl">
              {ib.role}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-grey sm:text-[15px]">
              {ib.shortSummary}
            </p>
          </div>

          {/* Compact Pillar Overview Grid */}
          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-hairline/60 py-4">
            {ib.sections.map((sec, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? Sparkles;
              return (
                <div key={sec.code} className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
                  <span className="font-mono text-xs font-medium text-soft-white/90 sm:text-[13px]">
                    <span className="text-crimson">{sec.code}.</span> {sec.shortLabel}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-7">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-all active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson sm:text-[13px] ${
                expanded
                  ? "border border-crimson bg-crimson/15 text-soft-white"
                  : "bg-crimson text-soft-white hover:bg-deep-red"
              }`}
            >
              <span>{expanded ? "Show Less" : "Learn More"}</span>
              {expanded ? (
                <ChevronUp className="h-4 w-4 text-crimson" aria-hidden="true" />
              ) : (
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Visual Product & Growth Ecosystem Loop Diagram */}
        <div className="border-l border-hairline/70 pl-0 lg:col-span-7 lg:pl-8">
          <div className="bg-[#0B0B0B]/70 p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em]">
              <span className="text-muted-grey">Product & Growth Ecosystem Loop</span>
              <span className="text-crimson">Core Focus Architecture</span>
            </div>

            <svg
              viewBox="0 0 420 154"
              className="h-auto w-full overflow-visible"
              role="img"
              aria-label="Product and growth loop connecting candidate data, AI automation, growth campaigns, product UX, and candidate engagement"
            >
              <defs>
                <radialGradient id="ib-core-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#E32636" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#E32636" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="204" cy="76" r="56" fill="url(#ib-core-glow)" />

              <path
                d="M 64 42 L 204 28 L 344 42 L 274 118 L 134 118 Z"
                fill="none"
                stroke="#E32636"
                strokeOpacity="0.6"
                strokeWidth="1.5"
              />
              <line
                x1="204"
                y1="28"
                x2="274"
                y2="118"
                stroke="#2A2A2A"
                strokeDasharray="3 4"
              />
              <line
                x1="204"
                y1="28"
                x2="134"
                y2="118"
                stroke="#2A2A2A"
                strokeDasharray="3 4"
              />

              {LOOP_NODES.map((node, i) => (
                <g key={node.label}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={i === 1 ? "6" : "4.5"}
                    fill={i === 1 || i === 3 ? "#E32636" : "#F5F3F0"}
                  />
                  <text
                    x={node.x}
                    y={node.y > 80 ? node.y + 18 : node.y - 12}
                    textAnchor="middle"
                    fill="#E6E2DD"
                    fontSize="11.5"
                    fontWeight={i === 1 ? "600" : "500"}
                    fontFamily="var(--font-inter), system-ui, sans-serif"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>

      {/* Expandable Visual Product Case Study (4 Graphical Workflows) */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-10 space-y-12 border-t border-crimson/45 pt-10">
              {/* Concise Case Study Context Line */}
              <div className="max-w-3xl border-l-2 border-crimson pl-5">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-crimson">
                  Product & Growth Focus
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-soft-white/90 sm:text-base">
                  {ib.overview}
                </p>
              </div>

              {/* A. Candidate Data & AI Automation — Visual Workflow */}
              <div className="border-b border-hairline/60 pb-10">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-crimson sm:text-sm">
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                    <span>A. Candidate Data & AI Automation</span>
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted-grey">
                    Operational Gap & Automation Pipeline
                  </span>
                </div>

                <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-11">
                  {WORKFLOW_A_STEPS.map((node, idx) => {
                    const StepIcon = node.icon;
                    return (
                      <React.Fragment key={node.id}>
                        <div className="border-l-2 border-crimson/70 bg-[#0C0C0C]/80 p-4 md:col-span-2">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-xs font-semibold text-crimson">
                              {node.step}
                            </span>
                            <StepIcon className="h-4 w-4 text-soft-white/80" aria-hidden="true" />
                          </div>
                          <div className="mt-2 font-display text-sm font-semibold text-soft-white sm:text-[15px]">
                            {node.label}
                          </div>
                          <div className="mt-1 font-mono text-xs text-muted-grey">
                            {node.sub}
                          </div>
                        </div>
                        {idx < WORKFLOW_A_STEPS.length - 1 && (
                          <div className="hidden justify-center md:col-span-1 md:flex">
                            <ArrowRight className="h-4 w-4 text-crimson" aria-hidden="true" />
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>

              {/* B. Candidate Acquisition & Growth — Segment-to-Purchase Journey */}
              <div className="border-b border-hairline/60 pb-10">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-crimson sm:text-sm">
                    <TrendingUp className="h-4 w-4" aria-hidden="true" />
                    <span>B. Candidate Acquisition & Growth</span>
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted-grey">
                    Segment-to-Purchase Funnel
                  </span>
                </div>

                <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                  {/* Left: 3 Audience Segment Nodes */}
                  <div className="space-y-2.5 border-l border-hairline pl-4 lg:col-span-4">
                    <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-muted-grey">
                      <Users className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                      <span>Audience Segments</span>
                    </div>
                    {GROWTH_SEGMENTS.map((seg) => (
                      <div
                        key={seg}
                        className="flex items-center justify-between border-b border-hairline/50 pb-2 text-sm font-medium text-soft-white"
                      >
                        <span>{seg}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-crimson/80" aria-hidden="true" />
                      </div>
                    ))}
                  </div>

                  {/* Center Bridge */}
                  <div className="hidden justify-center lg:col-span-1 lg:flex">
                    <ArrowRight className="h-5 w-5 text-crimson" aria-hidden="true" />
                  </div>

                  {/* Right: Connected Journey Progression */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
                    {GROWTH_JOURNEY.map((step, i) => (
                      <div
                        key={step.label}
                        className={`border-l-2 bg-[#0C0C0C]/80 p-4 ${
                          i === 2 ? "border-crimson" : "border-hairline"
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-xs text-crimson">
                          <span>0{i + 1}</span>
                          {i < 2 && (
                            <ArrowRight className="h-3.5 w-3.5 sm:hidden" aria-hidden="true" />
                          )}
                        </div>
                        <div className="mt-2 font-display text-sm font-semibold text-soft-white sm:text-[15px]">
                          {step.label}
                        </div>
                        <div className="mt-1 font-mono text-xs text-muted-grey">
                          {step.sub}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* C. Product Experience & Optimisation — Interactive 5-Stage Cycle */}
              <div className="border-b border-hairline/60 pb-10">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-crimson sm:text-sm">
                    <RefreshCw className="h-4 w-4" aria-hidden="true" />
                    <span>C. Product Experience & Optimisation</span>
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted-grey">
                    Iterative Improvement Cycle
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {PRODUCT_CYCLE_STEPS.map((item, idx) => {
                    const StepIcon = item.icon;
                    const active = activeCycleIdx === idx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveCycleIdx(idx)}
                        onClick={() => setActiveCycleIdx(idx)}
                        aria-pressed={active}
                        className={`flex flex-col items-start border-l-2 p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson ${
                          active
                            ? "border-crimson bg-crimson/10"
                            : "border-hairline bg-[#0C0C0C]/70 hover:border-soft-white/40"
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          <span className="font-mono text-xs font-semibold text-crimson">
                            {item.step}
                          </span>
                          <StepIcon
                            className={`h-4 w-4 ${active ? "text-crimson" : "text-muted-grey"}`}
                            aria-hidden="true"
                          />
                        </div>
                        <span className="mt-2 font-display text-sm font-semibold text-soft-white sm:text-[15px]">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-l-2 border-crimson/70 pl-4">
                  <p className="text-sm text-soft-white/90 sm:text-[15px]">
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-crimson">
                      Stage {PRODUCT_CYCLE_STEPS[activeCycleIdx]?.step}:{" "}
                    </span>
                    {PRODUCT_CYCLE_STEPS[activeCycleIdx]?.note}
                  </p>
                  <span className="font-mono text-xs text-muted-grey">
                    Metrics feed back into workflow discovery
                  </span>
                </div>
              </div>

              {/* D. Business & Product Impact — Visual Convergence Framework */}
              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-crimson sm:text-sm">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>D. Business & Product Impact</span>
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted-grey">
                    Strategic Value Framework
                  </span>
                </div>

                <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                    {IMPACT_DRIVERS.map((driver) => (
                      <div
                        key={driver.label}
                        className="flex items-center justify-between border-l-2 border-hairline bg-[#0C0C0C]/75 px-4 py-3.5"
                      >
                        <div>
                          <div className="font-display text-sm font-semibold text-soft-white sm:text-[15px]">
                            {driver.label}
                          </div>
                          <div className="mt-0.5 font-mono text-xs text-muted-grey">
                            {driver.sub}
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-crimson/80" aria-hidden="true" />
                      </div>
                    ))}
                  </div>

                  <div className="hidden justify-center lg:col-span-1 lg:flex">
                    <ArrowRight className="h-5 w-5 text-crimson" aria-hidden="true" />
                  </div>

                  {/* Convergent Hub Outcome */}
                  <div className="border-l-2 border-crimson bg-crimson/10 p-5 lg:col-span-3">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-crimson">
                      North Star Objective
                    </span>
                    <div className="mt-2 font-display text-lg font-bold leading-snug text-soft-white">
                      Long-Term Product & Business Growth
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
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
