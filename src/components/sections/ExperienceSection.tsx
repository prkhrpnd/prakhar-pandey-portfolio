"use client";

import { siteContent } from "@/data/content";
import InterviewBuddyExperience from "./InterviewBuddyExperience";
import EvalloExperience from "./EvalloExperience";
import PureIndiaEcosystem from "./PureIndiaEcosystem";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-label="Experience"
      className="relative px-6 py-28 sm:py-40 md:px-14"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Eyebrow */}
        <div className="mb-16 sm:mb-24">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-crimson">
              {siteContent.experience.eyebrow}
            </span>
            <span className="h-px flex-1 max-w-[120px] bg-hairline" />
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] text-soft-white sm:text-5xl">
            {siteContent.experience.headline}
          </h2>
        </div>

        {/* CHAPTER A: InterviewBuddy - Product & Growth Intern */}
        <InterviewBuddyExperience />

        {/* CHAPTER B: EVALLO.ai - Multi-Stage Visual Storytelling & Data Workflow */}
        <EvalloExperience />

        {/* CHAPTER B: PURE India - Dynamic PYGX Stakeholder Ecosystem */}
        <PureIndiaEcosystem />
      </div>
    </section>
  );
}
