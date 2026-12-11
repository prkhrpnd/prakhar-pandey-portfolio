"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronUp,
  Compass,
  GitBranch,
  Layers,
  Network,
  ShieldCheck,
  Sparkles,
  Target,
  Award,
} from "lucide-react";
import { ProjectCase, siteContent } from "@/data/content";

const PYGX_PHASES = [
  {
    id: "research",
    step: "01",
    label: "Research",
    tag: "Programme Discovery",
  },
  {
    id: "structure",
    step: "02",
    label: "Problem Structuring",
    tag: "Issue-Tree Mapping",
  },
  {
    id: "map",
    step: "03",
    label: "Stakeholder Mapping",
    tag: "6-Group Alignment",
  },
  {
    id: "recommend",
    step: "04",
    label: "Blueprint",
    tag: "Unified Rollout",
  },
] as const;

const PYGX_STAKEHOLDER_NODES = [
  { label: "Students", y: 24 },
  { label: "Schools", y: 56 },
  { label: "Families", y: 88 },
  { label: "Mentors", y: 120 },
  { label: "Internal Ops", y: 152 },
  { label: "Corporate", y: 184 },
] as const;

const CASE_ANALYSIS_STAGES = [
  {
    id: "clues",
    step: "01",
    label: "Ambiguous Clues",
    tag: "Incomplete Data Signals",
  },
  {
    id: "tree",
    step: "02",
    label: "Issue-Tree Logic",
    tag: "Root-Cause Synthesis",
  },
  {
    id: "jury",
    step: "03",
    label: "Jury Strategy",
    tag: "Executive Recommendation",
  },
] as const;

function PygxVisualDiagram({
  activePhase,
  onSelectPhase,
}: {
  activePhase: number;
  onSelectPhase: (idx: number) => void;
}) {
  return (
    <div>
      {/* Interactive Phase Selector Bar */}
      <div className="mb-5 flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.12em]">
        {PYGX_PHASES.map((phase, idx) => {
          const active = activePhase === idx;
          return (
            <React.Fragment key={phase.id}>
              <button
                type="button"
                onMouseEnter={() => onSelectPhase(idx)}
                onClick={() => onSelectPhase(idx)}
                className={`border-b-2 px-1.5 pb-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson ${
                  active
                    ? "border-crimson font-semibold text-soft-white"
                    : "border-transparent text-muted-grey hover:text-soft-white"
                }`}
              >
                <span className="text-crimson">{phase.step}</span> · {phase.label}
              </button>
              {idx < PYGX_PHASES.length - 1 && (
                <ArrowRight className="h-3.5 w-3.5 text-crimson/70" aria-hidden="true" />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Interactive Stakeholder-to-Framework Flow Diagram */}
      <div className="border-l-2 border-crimson/70 bg-[#0B0B0B]/70 p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em]">
          <span className="text-muted-grey">6-Stakeholder Convergence Architecture</span>
          <span className="text-crimson">{PYGX_PHASES[activePhase]?.tag}</span>
        </div>

        <svg
          viewBox="0 0 640 208"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Visual flow from six fragmented stakeholder touchpoints into a unified PYGX framework"
        >
          <defs>
            <radialGradient id="pygx-proj-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E32636" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#E32636" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Left: 6 Fragmented Stakeholder Touchpoints */}
          {PYGX_STAKEHOLDER_NODES.map((node, i) => {
            const isHighlighted = activePhase === 0 || activePhase === 2;
            return (
              <g key={node.label}>
                <path
                  d={`M 118 ${node.y} C 185 ${node.y}, 210 104, 268 104`}
                  fill="none"
                  stroke={isHighlighted ? "#E32636" : "#2D2D2D"}
                  strokeWidth={isHighlighted ? "1.6" : "1.2"}
                  strokeDasharray={activePhase >= 2 ? "none" : "4 4"}
                />
                <circle
                  cx="114"
                  cy={node.y}
                  r={isHighlighted ? "4.5" : "3.5"}
                  fill={i % 2 === 0 ? "#E32636" : "#F5F3F0"}
                />
                <text
                  x="102"
                  y={node.y + 4}
                  textAnchor="end"
                  fill={isHighlighted ? "#F5F3F0" : "#A6A6A6"}
                  fontSize="11.5"
                  fontFamily="var(--font-inter), system-ui, sans-serif"
                >
                  {node.label}
                </text>
              </g>
            );
          })}

          {/* Center: Bottleneck Resolution & Issue-Tree Gate */}
          <circle cx="272" cy="104" r="34" fill="url(#pygx-proj-core)" />
          <circle
            cx="272"
            cy="104"
            r="16"
            fill="#121212"
            stroke="#E32636"
            strokeWidth={activePhase === 1 ? "2.4" : "1.5"}
          />
          <circle cx="272" cy="104" r="5" fill="#E32636" />
          <text
            x="272"
            y="144"
            textAnchor="middle"
            fill={activePhase === 1 ? "#F5F3F0" : "#A6A6A6"}
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-inter), system-ui, sans-serif"
          >
            Issue-Tree Gate
          </text>

          {/* Bridge from Issue-Tree Gate to Unified Framework */}
          <line
            x1="288"
            y1="104"
            x2="438"
            y2="104"
            stroke="#E32636"
            strokeWidth={activePhase >= 2 ? "2.4" : "1.5"}
          />
          <polygon points="438,99 448,104 438,109" fill="#E32636" />

          {/* Right: Unified Framework Rings */}
          <circle
            cx="526"
            cy="104"
            r="64"
            fill="none"
            stroke="#242424"
            strokeDasharray="3 4"
          />
          <circle
            cx="526"
            cy="104"
            r="44"
            fill="none"
            stroke={activePhase === 3 ? "#E32636" : "#555555"}
            strokeWidth={activePhase === 3 ? "2.2" : "1.4"}
          />
          <circle cx="526" cy="104" r="18" fill="#161616" stroke="#E32636" strokeWidth="1.8" />
          <text
            x="526"
            y="108"
            textAnchor="middle"
            fill="#F5F3F0"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="var(--font-inter), system-ui, sans-serif"
          >
            PYGX
          </text>
          <text
            x="526"
            y="188"
            textAnchor="middle"
            fill={activePhase === 3 ? "#F5F3F0" : "#A6A6A6"}
            fontSize="11.5"
            fontWeight="600"
            fontFamily="var(--font-inter), system-ui, sans-serif"
          >
            Unified Blueprint
          </text>
        </svg>

        {/* 3 Compact Visual Indicators (No Paragraphs) */}
        <div className="mt-4 grid grid-cols-1 gap-4 border-t border-hairline/60 pt-4 sm:grid-cols-3">
          <div className="flex items-center gap-2.5">
            <Network className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-grey">
                Stakeholder Landscape
              </div>
              <div className="text-sm font-semibold text-soft-white">6 Aligned Groups</div>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <GitBranch className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-grey">
                Key Complexity
              </div>
              <div className="text-sm font-semibold text-soft-white">Fragmented Touchpoints</div>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-grey">
                Strategic Outcome
              </div>
              <div className="text-sm font-semibold text-soft-white">Repeatable Blueprint</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CaseStrategyVisualDiagram({
  activeStage,
  onSelectStage,
}: {
  activeStage: number;
  onSelectStage: (idx: number) => void;
}) {
  return (
    <div>
      {/* Interactive Strategy Stage Strip */}
      <div className="mb-5 flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.12em]">
        {CASE_ANALYSIS_STAGES.map((stage, idx) => {
          const active = activeStage === idx;
          return (
            <React.Fragment key={stage.id}>
              <button
                type="button"
                onMouseEnter={() => onSelectStage(idx)}
                onClick={() => onSelectStage(idx)}
                className={`border-b-2 px-1.5 pb-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson ${
                  active
                    ? "border-crimson font-semibold text-soft-white"
                    : "border-transparent text-muted-grey hover:text-soft-white"
                }`}
              >
                <span className="text-crimson">{stage.step}</span> · {stage.label}
              </button>
              {idx < CASE_ANALYSIS_STAGES.length - 1 && (
                <ArrowRight className="h-3.5 w-3.5 text-crimson/70" aria-hidden="true" />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Signal-to-Jury Analytical Diagram */}
      <div className="border-l-2 border-crimson/70 bg-[#0B0B0B]/70 p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em]">
          <span className="text-muted-grey">Signal-to-Strategy Synthesis Model</span>
          <span className="text-crimson">{CASE_ANALYSIS_STAGES[activeStage]?.tag}</span>
        </div>

        <svg
          viewBox="0 0 640 208"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Diagram converting ambiguous operational, pricing, and market clues through issue-tree synthesis into national jury strategy"
        >
          {/* Left: Ambiguous Market & Operational Clues */}
          {[
            { label: "Ops Clues", y: 42 },
            { label: "Pricing Gaps", y: 104 },
            { label: "Market Signals", y: 166 },
          ].map((clue) => (
            <g key={clue.label}>
              <circle
                cx="38"
                cy={clue.y}
                r={activeStage === 0 ? "5.5" : "4"}
                fill={activeStage === 0 ? "#E32636" : "#7A7A7A"}
              />
              <text
                x="52"
                y={clue.y + 4}
                fill={activeStage === 0 ? "#F5F3F0" : "#A6A6A6"}
                fontSize="11.5"
                fontFamily="var(--font-inter), system-ui, sans-serif"
              >
                {clue.label}
              </text>
              <line
                x1="146"
                y1={clue.y}
                x2="250"
                y2="104"
                stroke={activeStage <= 1 ? "#E32636" : "#303030"}
                strokeOpacity={activeStage <= 1 ? "0.75" : "0.6"}
                strokeDasharray="4 4"
              />
            </g>
          ))}

          {/* Center: 3-Branch Issue-Tree Synthesis */}
          <circle
            cx="260"
            cy="104"
            r="16"
            fill="#141414"
            stroke="#E32636"
            strokeWidth={activeStage === 1 ? "2.4" : "1.5"}
          />
          <circle cx="260" cy="104" r="5" fill="#F5F3F0" />
          <text
            x="260"
            y="138"
            textAnchor="middle"
            fill={activeStage === 1 ? "#F5F3F0" : "#A6A6A6"}
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-inter), system-ui, sans-serif"
          >
            Root-Cause Logic
          </text>

          {/* Branching Paths to Final Jury Pillars */}
          {[
            { label: "IIM Bangalore · Top 5 / 3,200", y: 34, featured: true },
            { label: "FLAME · 3rd Place", y: 80, featured: true },
            { label: "BITS Goa · Top 10 / 7,000+", y: 128, featured: false },
            { label: "IIM Indore · Finalist", y: 174, featured: false },
          ].map((res) => (
            <g key={res.label}>
              <path
                d={`M 276 104 C 340 104, 360 ${res.y}, 418 ${res.y}`}
                fill="none"
                stroke={res.featured || activeStage === 2 ? "#E32636" : "#353535"}
                strokeWidth={activeStage === 2 ? "2" : "1.3"}
              />
              <circle
                cx="424"
                cy={res.y}
                r={res.featured ? "5" : "3.8"}
                fill={res.featured ? "#E32636" : "#F5F3F0"}
              />
              <text
                x="438"
                y={res.y + 4}
                fill={res.featured || activeStage === 2 ? "#F5F3F0" : "#A6A6A6"}
                fontSize="12"
                fontWeight={res.featured ? "600" : "500"}
                fontFamily="var(--font-inter), system-ui, sans-serif"
              >
                {res.label}
              </text>
            </g>
          ))}
        </svg>

        {/* 3 Compact Visual Indicators (No Paragraphs) */}
        <div className="mt-4 grid grid-cols-1 gap-4 border-t border-hairline/60 pt-4 sm:grid-cols-3">
          <div className="flex items-center gap-2.5">
            <Compass className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-grey">
                Market Challenge
              </div>
              <div className="text-sm font-semibold text-soft-white">Ambiguous Clues</div>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-grey">
                Analytical Method
              </div>
              <div className="text-sm font-semibold text-soft-white">Issue-Tree Synthesis</div>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Award className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-grey">
                Arena Validation
              </div>
              <div className="text-sm font-semibold text-soft-white">8+ National Finals</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExpandedProjectBreakdown({ project }: { project: ProjectCase }) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden"
    >
      <div className="mt-8 grid grid-cols-1 gap-8 border-t border-crimson/40 pt-8 md:grid-cols-2">
        {/* Specific Challenge */}
        <div className="border-l-2 border-crimson/70 pl-5">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[13px]">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{project.challengeHeading}</span>
          </div>
          <h4 className="mt-2 font-display text-lg font-semibold text-soft-white">
            {project.problemLabel}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-soft-white/90 sm:text-base">
            {project.problem}
          </p>
        </div>

        {/* Specific Objective */}
        <div className="border-l-2 border-hairline pl-5">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[13px]">
            <Target className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{project.objectiveHeading}</span>
          </div>
          <h4 className="mt-2 font-display text-lg font-semibold text-soft-white">
            {project.objectiveLabel}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-soft-white/90 sm:text-base">
            {project.objective}
          </p>
        </div>

        {/* Contribution / Approach */}
        <div className="border-l-2 border-hairline pl-5">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[13px]">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{project.contributionHeading}</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5 font-mono text-xs sm:text-[13px]">
            {project.contributionSteps.map((step, sIdx) => (
              <span key={step} className="border-b border-hairline/50 pb-1.5 text-soft-white/90">
                <span className="text-crimson">0{sIdx + 1}</span> · {step}
              </span>
            ))}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-grey sm:text-base">
            {project.contributionDetail}
          </p>
        </div>

        {/* Strategy / Deliverable Outcome */}
        <div className="border-l-2 border-crimson/70 pl-5">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-crimson sm:text-[13px]">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{project.outcomeHeading}</span>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs sm:text-[13px]">
            {project.outcomeFlow.map((node, nIdx) => (
              <React.Fragment key={node}>
                <span className="border-b border-crimson/55 pb-0.5 text-soft-white">{node}</span>
                {nIdx < project.outcomeFlow.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-crimson/80" aria-hidden="true" />
                )}
              </React.Fragment>
            ))}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-grey sm:text-base">
            {project.outcomeDetail}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({});
  const [pygxPhase, setPygxPhase] = useState<number>(2);
  const [caseStage, setCaseStage] = useState<number>(1);

  const toggleProject = (id: string) =>
    setExpandedProjects((prev) => ({ ...prev, [id]: !prev[id] }));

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
          <p className="mt-3 max-w-xl text-sm text-muted-grey sm:text-base">
            {siteContent.projects.subline}
          </p>
        </div>

        <div className="divide-y divide-hairline/70 border-y border-hairline/70">
          {siteContent.projects.items.map((proj, idx) => {
            const isOpen = Boolean(expandedProjects[proj.id]);
            const isPygx = proj.id === "proj-pygx";

            return (
              <motion.article
                key={proj.id}
                initial={{ opacity: 1, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative py-14 sm:py-16"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-4 left-0 w-1/2 opacity-45"
                  style={{
                    background:
                      idx % 2 === 0
                        ? "radial-gradient(ellipse 65% 55% at 18% 50%, rgba(143,16,29,0.12) 0%, transparent 72%)"
                        : "radial-gradient(ellipse 65% 55% at 82% 50%, rgba(143,16,29,0.1) 0%, transparent 72%)",
                  }}
                />

                <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                  {/* Left / Project Title + Visual Callout + View More Trigger */}
                  <div className={`lg:col-span-4 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em]">
                      <span className="text-crimson">{proj.index}</span>
                      <span className="text-muted-grey">{proj.context}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-soft-white sm:text-3xl">
                      {proj.title}
                    </h3>

                    {/* Minimal Visual Summary Pills (No Long Paragraphs) */}
                    <div className="mt-5 flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.12em]">
                      <span className="border-b border-hairline pb-0.5 text-muted-grey">
                        {proj.problemLabel}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                      <span className="border-b border-crimson/65 pb-0.5 text-soft-white">
                        {proj.objectiveLabel}
                      </span>
                    </div>

                    {/* Primary Progressive-Disclosure Action */}
                    <div className="mt-7">
                      <button
                        type="button"
                        onClick={() => toggleProject(proj.id)}
                        aria-expanded={isOpen}
                        className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-all active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson sm:text-[13px] ${
                          isOpen
                            ? "border border-crimson bg-crimson/15 text-soft-white"
                            : "bg-crimson text-soft-white hover:bg-deep-red"
                        }`}
                      >
                        <span>{isOpen ? "Hide Details" : "View More"}</span>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4 text-crimson" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Right / Dedicated Interactive Visual Case Diagram */}
                  <div className={`lg:col-span-8 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                    {isPygx ? (
                      <PygxVisualDiagram
                        activePhase={pygxPhase}
                        onSelectPhase={setPygxPhase}
                      />
                    ) : (
                      <CaseStrategyVisualDiagram
                        activeStage={caseStage}
                        onSelectStage={setCaseStage}
                      />
                    )}
                  </div>
                </div>

                {/* Collapsible Full Case Details (Hidden by Default) */}
                <div className="relative z-10">
                  <AnimatePresence initial={false}>
                    {isOpen && <ExpandedProjectBreakdown project={proj} />}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
