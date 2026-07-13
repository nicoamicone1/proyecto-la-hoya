"use client";

import { useEffect, useRef, useState } from "react";

export default function ProgressBar({
  pct,
  tone = "pine",
  label,
}: {
  pct: number;
  tone?: "pine" | "clay" | "sky";
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4, rootMargin: "10000px 0px 0px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const barColor =
    tone === "clay"
      ? "bg-clay-500"
      : tone === "sky"
        ? "bg-pine-400"
        : "bg-pine-600";

  return (
    <div ref={ref}>
      {label && (
        <div className="mb-1.5 flex items-baseline justify-between text-sm">
          <span className="font-medium text-pine-900">{label}</span>
          <span className="font-semibold tabular-nums text-pine-700">
            {pct}%
          </span>
        </div>
      )}
      <div
        className="h-2.5 w-full overflow-hidden rounded-full bg-pine-100"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? `${pct}% completado`}
      >
        <div
          className={`h-full rounded-full ${barColor} transition-[width] duration-1000 ease-out motion-reduce:transition-none`}
          style={{ width: visible ? `${pct}%` : "0%" }}
        />
      </div>
    </div>
  );
}
