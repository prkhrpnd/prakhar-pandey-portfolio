"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { siteContent } from "@/data/content";

export function HeroSection({ loaderDone }: { loaderDone: boolean }) {
  const [photoSrc, setPhotoSrc] = useState(siteContent.hero.photo.src);
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Layered foreground parallax speeds
  const textY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.innerWidth < 768
    ) {
      return;
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!portraitRef.current) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      portraitRef.current.style.transform = `perspective(1200px) rotateY(${(nx * 4).toFixed(2)}deg) rotateX(${(-ny * 3.5).toFixed(2)}deg)`;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  const scrollToSection = (id: string) => {
    document
      .getElementById(id.replace("#", ""))
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden px-5 pb-10 pt-28 sm:px-8 md:pt-32"
    >
      {/* Subtle crimson studio key shading behind Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-[520px] w-[520px] rounded-full opacity-50"
        style={{
          background:
            "radial-gradient(circle, rgba(143,16,29,0.22) 0%, rgba(21,21,21,0.12) 45%, transparent 72%)",
        }}
      />

      <div className="mx-auto my-auto w-full max-w-studio">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Foreground Text Layer */}
          <motion.div style={{ y: textY }} className="relative z-10 lg:col-span-7">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-crimson" />
              <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-muted-grey">
                Portfolio
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.025em] text-soft-white">
              <span className="block">PRAKHAR</span>
              <span className="block">
                PANDEY<span className="text-crimson">.</span>
              </span>
            </h1>

            <p className="mt-6 font-display text-base font-medium tracking-wide text-soft-white/95 sm:text-lg">
              {siteContent.hero.identity.split("|").map((part, idx, arr) => (
                <React.Fragment key={part}>
                  <span>{part.trim()}</span>
                  {idx < arr.length - 1 && (
                    <span className="mx-3 text-crimson">|</span>
                  )}
                </React.Fragment>
              ))}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-grey sm:text-lg">
              {siteContent.hero.intro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection(siteContent.hero.primaryCta.target)}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-crimson px-7 py-3 font-body text-sm font-medium text-soft-white shadow-[0_12px_32px_rgba(227,38,54,0.28)] transition-all hover:bg-deep-red hover:shadow-[0_14px_36px_rgba(227,38,54,0.36)]"
              >
                <span>{siteContent.hero.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  scrollToSection(siteContent.hero.secondaryCta.target)
                }
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-soft-white/[0.05] px-7 py-3 font-body text-sm font-medium text-soft-white backdrop-blur-md transition-colors hover:bg-soft-white/[0.11]"
              >
                <span>{siteContent.hero.secondaryCta.label}</span>
              </button>
            </div>
          </motion.div>

          {/* Foreground Uncropped 3D Character Layer (complete ears, hair & shoulders visible with object-contain) */}
          <motion.div style={{ y: photoY }} className="relative z-10 lg:col-span-5">
            <div
              ref={portraitRef}
              style={{
                transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="relative mx-auto w-full max-w-[440px] lg:max-w-[500px]"
            >
              <div
                className="relative w-full overflow-visible"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,1) 88%, rgba(0,0,0,0) 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,1) 88%, rgba(0,0,0,0) 100%)",
                }}
              >
                <motion.img
                  src={photoSrc}
                  alt={siteContent.hero.photo.alt}
                  width={1152}
                  height={864}
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  onError={() => {
                    if (photoSrc !== siteContent.hero.photo.fallbackSrc) {
                      setPhotoSrc(siteContent.hero.photo.fallbackSrc);
                    }
                  }}
                  className="h-auto w-full object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.88)]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Invitation */}
      <div
        className={`mx-auto mt-10 flex flex-col items-center gap-3 transition-opacity duration-500 ${
          loaderDone ? "opacity-100" : "opacity-90"
        }`}
      >
        <span className="text-xs uppercase tracking-[0.22em] text-muted-grey">
          {siteContent.hero.scrollLabel}
        </span>
        <div className="h-9 w-px overflow-hidden bg-elevated">
          <div className="animate-pulse-drop h-full w-full bg-crimson" />
        </div>
      </div>
    </section>
  );
}
