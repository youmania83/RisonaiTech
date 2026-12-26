"use client";

/**
 * MotionWrapper — drop-in viewport reveal wrapper.
 *
 * Originally backed by framer-motion (`useInView` + <motion.div>); rewritten
 * to use a single IntersectionObserver + CSS transitions so it no longer
 * pulls framer-motion into the bundle. The public API (children, className,
 * delay, duration, variants, viewportOnce) is preserved for backwards
 * compatibility — `variants` is accepted but intentionally ignored.
 */

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CSSProperties, ReactNode } from "react";

interface MotionWrapperProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  // Accepted for backwards-compat with previous framer-motion API. Ignored.
  variants?: unknown;
  viewportOnce?: boolean;
}

function subscribeToMotionPreference(onChange: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getMotionPreferenceSnapshot() {
  if (typeof IntersectionObserver === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const getServerMotionPreferenceSnapshot = () => false;

export default function MotionWrapper({
  children,
  className = "",
  delay = 0,
  duration = 0.6,
  viewportOnce = true,
}: MotionWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const showImmediately = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreferenceSnapshot,
    getServerMotionPreferenceSnapshot
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || showImmediately || typeof IntersectionObserver === "undefined") return;

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            if (viewportOnce) {
              obs.disconnect();
              return;
            }
          } else if (!viewportOnce) {
            setVisible(false);
          }
        }
      },
      { threshold: 0.1 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [showImmediately, viewportOnce]);

  const isVisible = visible || showImmediately;
  const style: CSSProperties = {
    transitionProperty: "opacity, transform",
    transitionDuration: showImmediately ? "0s" : `${duration}s`,
    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
    transitionDelay: showImmediately ? "0s" : `${delay * 0.12}s`,
    transform: isVisible ? "translate3d(0, 0, 0)" : "translate3d(0, 40px, 0)",
    opacity: isVisible ? 1 : 0,
    willChange: isVisible ? "auto" : "opacity, transform",
  };

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
