"use client";

import React, { useEffect, useState } from "react";

export function ScrollProgressRail() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const maxDoc = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setProgress(Math.min(100, Math.max(0, (window.scrollY / maxDoc) * 100)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[55] h-[2px] bg-transparent"
    >
      <div
        className="h-full bg-crimson transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
