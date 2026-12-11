"use client";

import React, { useCallback, useState } from "react";
import { BootLoader } from "@/components/global/BootLoader";
import { GridBackground } from "@/components/global/GridBackground";
import { Navigation } from "@/components/global/Navigation";
import { ScrollProgressRail } from "@/components/global/ScrollProgressRail";
import { Footer } from "@/components/global/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import PortfolioOrbitSection from "@/components/sections/PortfolioOrbitSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  const [loaderDone, setLoaderDone] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  return (
    <>
      <BootLoader onComplete={handleLoaderComplete} />
      <GridBackground />
      <div aria-hidden="true" className="cinema-vignette" />
      <ScrollProgressRail />

      <Navigation />

      <main className="relative z-10">
        <HeroSection loaderDone={loaderDone} />
        <PortfolioOrbitSection />
        <AboutSection />
        <EducationSection />
        <AchievementsSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
