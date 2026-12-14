"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, ArrowUpRight } from "lucide-react";
import { siteContent } from "@/data/content";

export function ContactSection() {
  const { email, linkedin } = siteContent.contact;

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative scroll-mt-24 overflow-hidden px-5 py-20 sm:px-8 md:py-28"
    >
      {/* Focused closing red studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[440px] opacity-70"
        style={{
          background:
            "radial-gradient(ellipse 68% 65% at 50% 100%, rgba(143,16,29,0.32) 0%, rgba(21,21,21,0.22) 48%, transparent 78%)",
        }}
      />

      <motion.div
        initial={{ opacity: 1, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 mx-auto max-w-studio"
      >
        <div className="mb-12">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-6 bg-crimson" />
            <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-soft-white/90">
              {siteContent.contact.eyebrow}
            </span>
          </div>

          <h2 className="max-w-3xl font-display text-4xl font-bold leading-tight tracking-[-0.02em] text-soft-white sm:text-5xl md:text-6xl">
            {siteContent.contact.headline}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-grey sm:text-lg">
            {siteContent.contact.subline}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 pt-4 md:grid-cols-2 md:gap-12">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{email.label}</span>
            </div>
            {email.href ? (
              <a
                href={email.href}
                aria-label="Send email to Prakhar Pandey"
                className="studio-link inline-flex min-h-[44px] items-center gap-2 font-display text-xl font-semibold text-soft-white"
              >
                <span>{email.value}</span>
                <ArrowUpRight className="h-4 w-4 text-crimson" aria-hidden="true" />
              </a>
            ) : (
              <p className="font-display text-lg font-medium text-soft-white/90">
                {email.value}
              </p>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>{linkedin.label}</span>
            </div>
            {linkedin.href ? (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Prakhar Pandey on LinkedIn"
                className="studio-link inline-flex min-h-[44px] items-center gap-2 font-display text-xl font-semibold text-soft-white"
              >
                <span>{linkedin.value}</span>
                <ArrowUpRight className="h-4 w-4 text-crimson" aria-hidden="true" />
              </a>
            ) : (
              <p className="font-display text-lg font-medium text-soft-white/90">
                {linkedin.value}
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
