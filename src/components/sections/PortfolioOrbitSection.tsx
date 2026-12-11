"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteContent } from "@/data/content";

const CENTER = { x: 260, y: 240 };
const ORBIT_R = 148;

function getNodeGeometry(index: number, total: number) {
  // Start from top (-90 deg) clockwise
  const angleDeg = -90 + (index * 360) / total;
  const angleRad = (angleDeg * Math.PI) / 180;
  const x = CENTER.x + ORBIT_R * Math.cos(angleRad);
  const y = CENTER.y + ORBIT_R * Math.sin(angleRad);

  const labelR = ORBIT_R + 34;
  const lx = CENTER.x + labelR * Math.cos(angleRad);
  const ly = CENTER.y + labelR * Math.sin(angleRad) + 4;

  const cos = Math.cos(angleRad);
  const anchor: "middle" | "start" | "end" =
    Math.abs(cos) < 0.25 ? "middle" : cos > 0 ? "start" : "end";

  return { x, y, lx, ly, angleDeg, anchor };
}

export default function PortfolioOrbitSection() {
  const explorer = siteContent.portfolioExplorer;
  const prefersReducedMotion = useReducedMotion();

  const [activeId, setActiveId] = useState<string>("about");
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
    };
  }, []);

  const activeIndex = useMemo(
    () =>
      Math.max(
        0,
        explorer.nodes.findIndex((n) => n.id === activeId)
      ),
    [explorer.nodes, activeId]
  );

  const activeNode = explorer.nodes[activeIndex] ?? explorer.nodes[0];
  const activeGeo = getNodeGeometry(activeIndex, explorer.nodes.length);

  const navigateToSection = (sectionId: string) => {
    if (navTimerRef.current) clearTimeout(navTimerRef.current);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    }
  };

  const handleSelectNode = (nodeId: string, sectionId: string) => {
    setActiveId(nodeId);
    if (navTimerRef.current) clearTimeout(navTimerRef.current);
    navTimerRef.current = setTimeout(
      () => navigateToSection(sectionId),
      prefersReducedMotion ? 120 : 420
    );
  };

  // Perimeter calibration tick marks (24 ticks around outer bezel)
  const bezelTicks = useMemo(() => {
    return Array.from({ length: 24 }, (_, idx) => {
      const rad = ((idx * 15 - 90) * Math.PI) / 180;
      const r1 = 166;
      const r2 = idx % 2 === 0 ? 174 : 170;
      return {
        x1: CENTER.x + r1 * Math.cos(rad),
        y1: CENTER.y + r1 * Math.sin(rad),
        x2: CENTER.x + r2 * Math.cos(rad),
        y2: CENTER.y + r2 * Math.sin(rad),
        major: idx % 2 === 0,
      };
    });
  }, []);

  return (
    <section
      id="explore"
      aria-label="Portfolio Exploration Radar"
      className="relative border-y border-hairline/70 px-6 py-24 sm:py-32 md:px-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_50%,rgba(227,38,54,0.07),transparent_58%)]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.26em] text-crimson">
                {explorer.eyebrow}
              </span>
              <span className="h-px w-20 bg-hairline" />
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] text-soft-white sm:text-5xl">
              {explorer.headline}
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-muted-grey">
            {explorer.subline}
          </p>
        </div>

        {/* Orbital Instrument + Contextual Navigation Readout */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Precision Orbital Instrument */}
          <div className="relative lg:col-span-6">
            <svg
              viewBox="0 0 520 480"
              className="mx-auto h-auto w-full max-w-[500px] select-none overflow-visible"
              role="img"
              aria-label={`Interactive portfolio exploration dial with ${activeNode.label} selected`}
            >
              <defs>
                <radialGradient id="orbit-core-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(227,38,54,0.34)" />
                  <stop offset="65%" stopColor="rgba(143,16,29,0.08)" />
                  <stop offset="100%" stopColor="rgba(8,8,8,0)" />
                </radialGradient>
              </defs>

              {/* Concentric Metallic Calibration Rings */}
              <circle
                cx={CENTER.x}
                cy={CENTER.y}
                r="174"
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
              />
              <circle
                cx={CENTER.x}
                cy={CENTER.y}
                r={ORBIT_R}
                fill="none"
                stroke="#222222"
                strokeWidth="1.2"
              />
              <circle
                cx={CENTER.x}
                cy={CENTER.y}
                r="92"
                fill="none"
                stroke="rgba(255,255,255,0.07)"
                strokeWidth="1"
                strokeDasharray="2 6"
              />

              {/* Degree Tick Marks */}
              {bezelTicks.map((t, idx) => (
                <line
                  key={idx}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  stroke={t.major ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.07)"}
                  strokeWidth={t.major ? "1.2" : "1"}
                />
              ))}

              {/* Rotating Crimson Arc Sector aligned to active node */}
              <motion.circle
                cx={CENTER.x}
                cy={CENTER.y}
                r="116"
                fill="none"
                stroke="rgba(227,38,54,0.6)"
                strokeWidth="1.8"
                strokeDasharray="72 660"
                initial={{ rotate: activeGeo.angleDeg - 18 }}
                animate={{ rotate: activeGeo.angleDeg - 18 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: `${CENTER.x}px ${CENTER.y}px` }}
              />

              {/* Subtle Radial Spokes + Animated Active Orbital Connection */}
              {explorer.nodes.map((node, i) => {
                const geo = getNodeGeometry(i, explorer.nodes.length);
                const isSelected = node.id === activeNode.id;
                return (
                  <g key={`spoke-${node.id}`}>
                    <line
                      x1={CENTER.x}
                      y1={CENTER.y}
                      x2={geo.x}
                      y2={geo.y}
                      stroke="rgba(255,255,255,0.07)"
                      strokeWidth="1"
                    />
                    {isSelected && (
                      <motion.line
                        key={`active-spoke-${node.id}`}
                        x1={CENTER.x}
                        y1={CENTER.y}
                        x2={geo.x}
                        y2={geo.y}
                        stroke="#E32636"
                        strokeWidth="2"
                        pathLength={1}
                        strokeDasharray="1"
                        initial={{ strokeDashoffset: 1 }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </g>
                );
              })}

              {/* Central Illuminated Core */}
              <circle cx={CENTER.x} cy={CENTER.y} r="72" fill="url(#orbit-core-glow)" />
              <circle
                cx={CENTER.x}
                cy={CENTER.y}
                r="52"
                fill="#0A0A0A"
                stroke="rgba(227,38,54,0.6)"
                strokeWidth="1.4"
              />
              <circle
                cx={CENTER.x}
                cy={CENTER.y}
                r="44"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
              <text
                x={CENTER.x}
                y={CENTER.y - 6}
                textAnchor="middle"
                fill="#E32636"
                fontSize="16"
                fontWeight="700"
                fontFamily="var(--font-inter), system-ui, sans-serif"
              >
                {activeNode.code}
              </text>
              <text
                x={CENTER.x}
                y={CENTER.y + 13}
                textAnchor="middle"
                fill="#F5F3F0"
                fontSize="9"
                fontWeight="600"
                letterSpacing="1.6"
                fontFamily="var(--font-inter), system-ui, sans-serif"
              >
                {activeNode.label.toUpperCase()}
              </text>

              {/* Selectable Chapter Nodes */}
              {explorer.nodes.map((node, i) => {
                const geo = getNodeGeometry(i, explorer.nodes.length);
                const isSelected = node.id === activeNode.id;
                return (
                  <g
                    key={node.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    aria-label={`Select and navigate to ${node.label}`}
                    onMouseEnter={() => setActiveId(node.id)}
                    onFocus={() => setActiveId(node.id)}
                    onClick={() => handleSelectNode(node.id, node.sectionId)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelectNode(node.id, node.sectionId);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <circle cx={geo.x} cy={geo.y} r="24" fill="transparent" />

                    {isSelected && !prefersReducedMotion && (
                      <motion.circle
                        cx={geo.x}
                        cy={geo.y}
                        r={14}
                        fill="none"
                        stroke="rgba(227,38,54,0.55)"
                        strokeWidth="1"
                        initial={{ r: 14, opacity: 0.7 }}
                        animate={{ r: [14, 21, 14], opacity: [0.7, 0.2, 0.7] }}
                        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                      />
                    )}

                    <motion.circle
                      cx={geo.x}
                      cy={geo.y}
                      r={isSelected ? 10.5 : 6.5}
                      initial={{ r: isSelected ? 10.5 : 6.5 }}
                      animate={{ r: isSelected ? 10.5 : 6.5 }}
                      transition={{ duration: 0.22 }}
                      fill={isSelected ? "#E32636" : "#121212"}
                      stroke={isSelected ? "#F5F3F0" : "#5A5A5A"}
                      strokeWidth={isSelected ? "2" : "1.3"}
                    />

                    <text
                      x={geo.lx}
                      y={geo.ly}
                      textAnchor={geo.anchor}
                      fill={isSelected ? "#F5F3F0" : "#8E8E8E"}
                      fontSize={isSelected ? "12" : "10.5"}
                      fontWeight={isSelected ? "700" : "500"}
                      fontFamily="var(--font-inter), system-ui, sans-serif"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Right: Contextual Preview & Direct Navigation Control */}
          <div className="lg:col-span-6">
            {/* Compact Chapter Index Tabs (Borderless underline selector, no boxy button grid) */}
            <div className="mb-8 flex flex-wrap gap-x-5 gap-y-2 border-b border-hairline/70 pb-2">
              {explorer.nodes.map((node) => {
                const selected = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onMouseEnter={() => setActiveId(node.id)}
                    onFocus={() => setActiveId(node.id)}
                    onClick={() => handleSelectNode(node.id, node.sectionId)}
                    aria-pressed={selected}
                    className={`min-h-[38px] border-b-2 pb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson ${
                      selected
                        ? "border-crimson text-soft-white"
                        : "border-transparent text-muted-grey hover:text-soft-white"
                    }`}
                  >
                    {node.code} · {node.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="border-l-2 border-crimson pl-6"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-crimson">
                  Chapter {activeNode.code} · {activeNode.highlight}
                </span>
                <h3 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-soft-white sm:text-4xl">
                  {activeNode.label}
                </h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-grey">
                  {activeNode.summary}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => navigateToSection(activeNode.sectionId)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-crimson px-6 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-soft-white shadow-[0_10px_28px_rgba(227,38,54,0.28)] transition-all hover:bg-deep-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-soft-white"
                  >
                    <span>Jump to {activeNode.label}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-grey">
                    Section #{activeNode.sectionId}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
