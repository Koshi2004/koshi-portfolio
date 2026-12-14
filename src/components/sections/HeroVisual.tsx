"use client";

import { motion, useReducedMotion } from "motion/react";
import { site } from "@/data/site";

export function HeroVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
      <div className="flex items-center gap-4">
        <div
          aria-hidden="true"
          className="flex size-16 items-center justify-center rounded-full bg-surface-2 font-mono text-xl font-semibold text-accent ring-2 ring-accent/40"
        >
          {site.initials}
        </div>
        <div>
          <p className="font-semibold">{site.name}</p>
          <p className="font-mono text-xs text-muted">CSE · University of Moratuwa</p>
        </div>
      </div>

      <svg
        viewBox="0 0 400 220"
        role="img"
        aria-label="Illustrative training loss curve decreasing over epochs"
        className="mt-6 h-auto w-full"
      >
        {[40, 90, 140].map((y) => (
          <line key={y} x1="30" x2="390" y1={y} y2={y} className="stroke-border" strokeWidth="1" />
        ))}
        <line x1="30" y1="190" x2="390" y2="190" className="stroke-muted/50" strokeWidth="1" />
        <line x1="30" y1="20" x2="30" y2="190" className="stroke-muted/50" strokeWidth="1" />

        <motion.path
          d="M30 40 C 80 45, 100 130, 160 158 S 280 182, 390 186"
          fill="none"
          className="stroke-accent"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: reduceMotion ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: "easeOut" }}
        />

        <text x="36" y="16" className="fill-muted font-mono text-[10px]">loss</text>
        <text x="350" y="208" className="fill-muted font-mono text-[10px]">epochs</text>
      </svg>

      <p className="mt-2 font-mono text-xs text-muted">illustrative training curve</p>
    </div>
  );
}