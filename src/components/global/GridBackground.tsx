"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { PointerState } from "./GridScene3D";

const GridScene3D = dynamic(() => import("./GridScene3D"), {
  ssr: false,
  loading: () => null,
});

export function GridBackground() {
  const [mount3D, setMount3D] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const pointer = useRef<PointerState>({ x: 0, y: 0, scrollY: 0 });

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;
    const lowCores =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 2;

    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    if (!reduced && !isMobile && !lowCores) {
      try {
        const canvas = document.createElement("canvas");
        const gl =
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl");
        if (gl) {
          if ("requestIdleCallback" in window) {
            idleId = window.requestIdleCallback(() => setMount3D(true), {
              timeout: 400,
            });
          } else {
            timerId = setTimeout(() => setMount3D(true), 100);
          }
        }
      } catch {
        setMount3D(false);
      }
    }

    const onVisibility = () => {
      setIsVisible(document.visibilityState === "visible");
    };
    const onResize = () => {
      if (window.innerWidth < 768) {
        setMount3D(false);
      } else if (!reduced && !lowCores) {
        setMount3D(true);
      }
    };
    const onPointerMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => {
      pointer.current.scrollY = window.scrollY;
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (idleId && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timerId) clearTimeout(timerId);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-void"
    >
      {/* Layered studio radial shading (soft deep red to charcoal to obsidian) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 46% at 62% 36%, rgba(143,16,29,0.2) 0%, rgba(21,21,21,0.36) 46%, rgba(8,8,8,0.98) 100%)",
        }}
      />

      {mount3D && <GridScene3D pointer={pointer} isVisible={isVisible} />}
    </div>
  );
}
