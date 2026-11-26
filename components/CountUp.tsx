"use client";

import { useEffect, useRef, useState } from "react";

const DURATION_MS = 1100;

// Renders e.g. "200+ users" and, when it scrolls into view, counts the
// number up from 0. Text without a number is shown as-is.
export function CountUp({ text }: { text: string }) {
  const match = text.match(/^(~?)(\d+)(.*)$/);
  const target = match ? Number(match[2]) : null;
  const [value, setValue] = useState<number | null>(target);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (target === null || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / DURATION_MS, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setValue(Math.round(target * eased));
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        setValue(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  if (!match) return <>{text}</>;
  return (
    <span ref={ref} className="tabular-nums">
      {match[1]}
      {value}
      {match[3]}
    </span>
  );
}
