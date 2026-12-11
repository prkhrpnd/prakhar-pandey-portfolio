"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { siteContent } from "@/data/content";

export function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-void/90 px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-studio flex-col items-start justify-between gap-6 border-t border-hairline/60 pt-8 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-soft-white">
            {siteContent.footer.brand}
          </div>
          <p className="text-xs text-muted-grey">
            {siteContent.footer.note} · {siteContent.footer.copyright}
          </p>
        </div>

        <button
          type="button"
          onClick={handleBackToTop}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-soft-white/[0.05] px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] text-soft-white transition-colors hover:bg-soft-white/[0.1] hover:text-crimson"
        >
          <span>{siteContent.footer.backToTop}</span>
          <ArrowUp className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
