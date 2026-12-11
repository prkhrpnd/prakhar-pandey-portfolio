"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteContent } from "@/data/content";

const CENTER = { x: 300, y: 190 };

const NODE_COORDS: Record<
  string,
  { x: number; y: number; labelX: number; labelY: number; anchor: "middle" | "start" | "end" }
> = {
  students: { x: 300, y: 56, labelX: 300, labelY: 28, anchor: "middle" },
  schools: { x: 422, y: 124, labelX: 444, labelY: 120, anchor: "start" },
  mentors: { x: 422, y: 256, labelX: 444, labelY: 262, anchor: "start" },
  organisation: { x: 300, y: 324, labelX: 300, labelY: 356, anchor: "middle" },
  families: { x: 178, y: 256, labelX: 156, labelY: 262, anchor: "end" },
  corporate: { x: 178, y: 124, labelX: 156, labelY: 120, anchor: "end" },
};

// Baseline structural ring + key cross-links rendered dimly at rest
const BASELINE_EDGES: Array<[string, string]> = [
  ["students", "schools"],
  ["schools", "mentors"],
  ["mentors", "organisation"],
  ["organisation", "families"],
  ["families", "corporate"],
  ["corporate", "students"],
  ["students", "organisation"],
  ["schools", "families"],
  ["mentors", "corporate"],
];

function computeCurveMidpoint(
  a: { x: number; y: number },
  b: { x: number; y: number }
) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  // Pull quadratic control point subtly toward the PYGX center for organic orbital curvature
  const cx = mx * 0.72 + CENTER.x * 0.28;
  const cy = my * 0.72 + CENTER.y * 0.28;
  // Approximate midpoint at t = 0.5 for Bezier particle motion
  const qx = 0.25 * a.x + 0.5 * cx + 0.25 * b.x;
  const qy = 0.25 * a.y + 0.5 * cy + 0.25 * b.y;
  return { cx, cy, qx, qy };
}

export default function PureIndiaEcosystem() {
  const pure = siteContent.experience.pureIndia;
  const prefersReducedMotion = useReducedMotion();

  const [activeId, setActiveId] = useState<string>("students");

  const activeNode = useMemo(
    () => pure.stakeholders.find((s) => s.id === activeId) ?? pure.stakeholders[0],
    [pure.stakeholders, activeId]
  );

  const connectedTargetIds = useMemo(
    () => new Set(activeNode.connections.map((c) => c.targetId)),
    [activeNode]
  );

  const activeCoord = NODE_COORDS[activeNode.id] ?? CENTER;

  return (
    <article aria-label="PURE India PYGX Consulting" className="pt-8">
      <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-crimson">
            02 · {pure.role}
          </span>
          <h3 className="mt-3 font-display text-4xl font-bold tracking-[-0.025em] text-soft-white sm:text-5xl">
            {pure.company}
          </h3>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-grey sm:text-lg">
            {pure.summary}
          </p>
        </div>

        <p className="max-w-xs font-mono text-[11px] uppercase tracking-[0.18em] text-muted-grey">
          Interactive Network · Select any stakeholder to rewire active programme flows
        </p>
      </div>

      {/* Main Dynamic Circle + Live Relationship Readout */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Living Multi-Path Stakeholder Circle */}
        <div className="relative lg:col-span-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(227,38,54,0.11),transparent_62%)]"
          />

          <svg
            viewBox="0 0 600 380"
            className="relative h-auto w-full select-none overflow-visible"
            role="img"
            aria-label={`PURE Youth Global Exchange living stakeholder network with ${activeNode.label} selected`}
          >
            <defs>
              <radialGradient id="pygx-hub-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(227,38,54,0.28)" />
                <stop offset="100%" stopColor="rgba(227,38,54,0)" />
              </radialGradient>
            </defs>

            {/* Outer & Inner Structural Orbital Rings */}
            <circle
              cx={CENTER.x}
              cy={CENTER.y}
              r="142"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
            <motion.circle
              cx={CENTER.x}
              cy={CENTER.y}
              r="116"
              fill="none"
              stroke="rgba(227,38,54,0.18)"
              strokeWidth="1"
              strokeDasharray="4 8"
              animate={prefersReducedMotion ? undefined : { rotate: 360 }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 48, repeat: Infinity, ease: "linear" }
              }
              style={{ transformOrigin: `${CENTER.x}px ${CENTER.y}px` }}
            />

            {/* Baseline Perimeter & Cross-Network Mesh */}
            {BASELINE_EDGES.map(([aId, bId]) => {
              const a = NODE_COORDS[aId];
              const b = NODE_COORDS[bId];
              if (!a || !b) return null;
              const { cx, cy } = computeCurveMidpoint(a, b);
              return (
                <path
                  key={`mesh-${aId}-${bId}`}
                  d={`M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`}
                  fill="none"
                  stroke="#1E1E1E"
                  strokeWidth="1"
                />
              );
            })}

            {/* Subtle Spokes to PYGX Core */}
            {pure.stakeholders.map((st) => {
              const pt = NODE_COORDS[st.id];
              const isSelected = st.id === activeNode.id;
              return (
                <line
                  key={`spoke-${st.id}`}
                  x1={CENTER.x}
                  y1={CENTER.y}
                  x2={pt.x}
                  y2={pt.y}
                  stroke={isSelected ? "rgba(227,38,54,0.65)" : "#1B1B1B"}
                  strokeWidth={isSelected ? "1.6" : "1"}
                  strokeDasharray={isSelected ? "none" : "2 4"}
                />
              );
            })}

            {/* ACTIVE OUTGOING CURVED PATHS + MOVING LIGHT PARTICLES */}
            <AnimatePresence>
              {activeNode.connections.map((conn, idx) => {
                const targetCoord = NODE_COORDS[conn.targetId];
                if (!targetCoord) return null;
                const { cx, cy, qx, qy } = computeCurveMidpoint(
                  activeCoord,
                  targetCoord
                );
                const pathD = `M ${activeCoord.x} ${activeCoord.y} Q ${cx} ${cy} ${targetCoord.x} ${targetCoord.y}`;

                return (
                  <g key={`${activeNode.id}->${conn.targetId}`}>
                    {/* Outer crimson soft aura path */}
                    <motion.path
                      d={pathD}
                      fill="none"
                      stroke="rgba(227,38,54,0.22)"
                      strokeWidth="5"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                    />
                    {/* Animated primary crimson trace */}
                    <motion.path
                      d={pathD}
                      fill="none"
                      stroke="#E32636"
                      strokeWidth="1.9"
                      pathLength={1}
                      strokeDasharray="1"
                      initial={{ strokeDashoffset: 1, opacity: 0.4 }}
                      animate={{ strokeDashoffset: 0, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: 0.55,
                        delay: idx * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />

                    {/* Continuous moving crimson-white signal packet */}
                    {!prefersReducedMotion && (
                      <motion.circle
                        r="3.2"
                        fill="#F5F3F0"
                        stroke="#E32636"
                        strokeWidth="1.5"
                        initial={{ cx: activeCoord.x, cy: activeCoord.y, opacity: 0 }}
                        animate={{
                          cx: [activeCoord.x, qx, targetCoord.x],
                          cy: [activeCoord.y, qy, targetCoord.y],
                          opacity: [0, 1, 0.9, 0],
                        }}
                        transition={{
                          duration: 2.1,
                          repeat: Infinity,
                          delay: idx * 0.28,
                          ease: "easeInOut",
                        }}
                      />
                    )}
                  </g>
                );
              })}
            </AnimatePresence>

            {/* Central PYGX Hub */}
            <circle cx={CENTER.x} cy={CENTER.y} r="44" fill="url(#pygx-hub-glow)" />
            <circle
              cx={CENTER.x}
              cy={CENTER.y}
              r="30"
              fill="#0C0C0C"
              stroke="rgba(227,38,54,0.6)"
              strokeWidth="1.3"
            />
            <text
              x={CENTER.x}
              y={CENTER.y - 3}
              textAnchor="middle"
              fill="#F5F3F0"
              fontSize="11"
              fontWeight="700"
              letterSpacing="2"
              fontFamily="var(--font-inter), system-ui, sans-serif"
            >
              PYGX
            </text>
            <text
              x={CENTER.x}
              y={CENTER.y + 11}
              textAnchor="middle"
              fill="#A6A6A6"
              fontSize="8"
              letterSpacing="1.6"
              fontFamily="var(--font-inter), system-ui, sans-serif"
            >
              ECOSYSTEM
            </text>

            {/* Selectable Stakeholder Nodes */}
            {pure.stakeholders.map((st) => {
              const pt = NODE_COORDS[st.id];
              const isSelected = st.id === activeNode.id;
              const isLinked = connectedTargetIds.has(st.id);

              return (
                <g
                  key={st.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`Select ${st.label} (${st.role})`}
                  onClick={() => setActiveId(st.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveId(st.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  {/* Larger invisible hit area for touch/pointer accuracy */}
                  <circle cx={pt.x} cy={pt.y} r="26" fill="transparent" />

                  {/* Pulse Ring for Selected Node */}
                  {isSelected && !prefersReducedMotion && (
                    <motion.circle
                      cx={pt.x}
                      cy={pt.y}
                      r={15}
                      fill="none"
                      stroke="rgba(227,38,54,0.5)"
                      strokeWidth="1"
                      initial={{ r: 15, opacity: 0.65 }}
                      animate={{ r: [15, 24, 15], opacity: [0.65, 0.15, 0.65] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}

                  {/* Connected node subtle ring */}
                  {isLinked && !isSelected && (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="16"
                      fill="rgba(227,38,54,0.12)"
                      stroke="rgba(227,38,54,0.45)"
                      strokeWidth="1"
                    />
                  )}

                  {/* Node body */}
                  <motion.circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? 11.5 : isLinked ? 9 : 6.5}
                    initial={{ r: isSelected ? 11.5 : isLinked ? 9 : 6.5 }}
                    animate={{
                      r: isSelected ? 11.5 : isLinked ? 9 : 6.5,
                    }}
                    transition={{ duration: 0.25 }}
                    fill={
                      isSelected
                        ? "#E32636"
                        : isLinked
                        ? "#241013"
                        : "#141414"
                    }
                    stroke={
                      isSelected
                        ? "#F5F3F0"
                        : isLinked
                        ? "#E32636"
                        : "#525252"
                    }
                    strokeWidth={isSelected ? "2" : "1.4"}
                  />

                  {/* Crisp label */}
                  <text
                    x={pt.labelX}
                    y={pt.labelY}
                    textAnchor={pt.anchor}
                    fill={
                      isSelected
                        ? "#F5F3F0"
                        : isLinked
                        ? "#E6E2DD"
                        : "#7D7D7D"
                    }
                    fontSize={isSelected ? "12.5" : "11"}
                    fontWeight={isSelected ? "700" : isLinked ? "600" : "500"}
                    fontFamily="var(--font-inter), system-ui, sans-serif"
                  >
                    {st.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Accessible Touch/Keyboard Stakeholder Underline Index (no rectangular chip boxes) */}
          <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 border-t border-hairline/60 pt-4 lg:justify-start">
            {pure.stakeholders.map((st) => {
              const selected = st.id === activeNode.id;
              const linked = connectedTargetIds.has(st.id);
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setActiveId(st.id)}
                  aria-pressed={selected}
                  className={`min-h-[38px] border-b-2 pb-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson ${
                    selected
                      ? "border-crimson text-soft-white"
                      : linked
                      ? "border-crimson/45 text-soft-white/85 hover:text-soft-white"
                      : "border-transparent text-muted-grey hover:text-soft-white"
                  }`}
                >
                  {st.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Structured Stakeholder Context & Live Relationship Flows */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="border-l-2 border-crimson pl-6"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-crimson">
                {activeNode.role}
              </span>
              <h4 className="mt-2 font-display text-2xl font-bold text-soft-white sm:text-3xl">
                {activeNode.label}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-muted-grey sm:text-base">
                {activeNode.description}
              </p>

              {/* Connected Stakeholder Relationships (Interactive Traverse) */}
              <div className="mt-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-grey">
                  Active Relationships ({activeNode.connections.length})
                </span>
                <div className="mt-3 space-y-2.5">
                  {activeNode.connections.map((conn) => {
                    const target = pure.stakeholders.find(
                      (s) => s.id === conn.targetId
                    );
                    if (!target) return null;
                    return (
                      <button
                        key={conn.targetId}
                        type="button"
                        onClick={() => setActiveId(target.id)}
                        className="group flex w-full items-center justify-between border-b border-hairline/70 py-2 text-left transition-colors hover:border-crimson/70"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
                          <span className="text-xs font-semibold text-soft-white group-hover:text-crimson">
                            {target.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] tracking-[0.06em] text-muted-grey">
                            {conn.flowLabel}
                          </span>
                          <ArrowRight className="h-3 w-3 text-muted-grey transition-transform group-hover:translate-x-0.5 group-hover:text-crimson" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Programme Interactions */}
              <div className="mt-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-grey">
                  Programme Interactions
                </span>
                <ul className="mt-2.5 space-y-2">
                  {activeNode.programmeInteractions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-soft-white/85 sm:text-sm"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-crimson" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Concise Programme Scope Summary */}
          <div className="mt-9 border-t border-hairline/80 pt-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-grey">
              Consulting Scope
            </span>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {pure.bullets.map((b) => (
                <li key={b} className="text-xs leading-relaxed text-muted-grey">
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
