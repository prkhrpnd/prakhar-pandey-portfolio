"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { siteContent } from "@/data/content";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sectionEls = siteContent.navigation.items
      .map((i) => document.getElementById(i.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-38% 0px -48% 0px", threshold: 0.05 }
    );

    sectionEls.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-void/80 shadow-[0_12px_36px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-16 max-w-studio items-center justify-between px-5 sm:px-8"
        >
          {/* Borderless typographic monogram */}
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            aria-label="Prakhar Pandey - Home"
            className="flex min-h-[44px] min-w-[44px] items-center font-display text-lg font-bold tracking-[0.14em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson"
          >
            <span className="text-soft-white">P</span>
            <span className="text-crimson">P</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-5 lg:flex xl:gap-6">
            {siteContent.navigation.items.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`studio-link min-h-[44px] font-body text-sm transition-colors ${
                    isActive
                      ? "font-medium text-soft-white"
                      : "text-muted-grey hover:text-soft-white"
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-crimson"
                    />
                  )}
                  <span>{item.label}</span>
                </button>
              );
            })}

            <a
              href={siteContent.resume.href}
              download={siteContent.resume.downloadName}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-soft-white/[0.06] px-5 py-1.5 font-body text-xs font-medium uppercase tracking-[0.12em] text-soft-white backdrop-blur-md transition-colors hover:bg-crimson"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-soft-white/[0.05] text-soft-white backdrop-blur-md lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{ backgroundColor: "rgba(8, 8, 8, 0.97)" }}
            className="fixed inset-0 z-40 flex flex-col justify-between px-6 pb-10 pt-24 backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1">
              {siteContent.navigation.items.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className="flex min-h-[52px] w-full items-center justify-between border-b border-hairline/70 py-3 text-left font-display text-2xl font-medium text-soft-white"
                  >
                    <span className="flex items-center gap-3">
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-crimson" />
                      )}
                      <span>{item.label}</span>
                    </span>
                    <span className="text-crimson">→</span>
                  </button>
                );
              })}
            </div>

            <a
              href={siteContent.resume.href}
              download={siteContent.resume.downloadName}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-crimson font-body text-sm font-medium uppercase tracking-[0.14em] text-soft-white"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{siteContent.resume.label}</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
