import Image from "next/image";
import type { Project } from "@/types";

function Motif({ kind }: { kind: Project["visual"] }) {
  switch (kind) {
    case "schema":
      return (
        <>
          <rect x="30" y="25" width="80" height="55" rx="6" className="stroke-accent" />
          <line x1="30" y1="42" x2="110" y2="42" className="stroke-accent" />
          <line x1="40" y1="54" x2="90" y2="54" className="stroke-muted/60" />
          <line x1="40" y1="65" x2="75" y2="65" className="stroke-muted/60" />
          <rect x="200" y="25" width="90" height="55" rx="6" className="stroke-accent" />
          <line x1="200" y1="42" x2="290" y2="42" className="stroke-accent" />
          <line x1="210" y1="54" x2="270" y2="54" className="stroke-muted/60" />
          <line x1="210" y1="65" x2="250" y2="65" className="stroke-muted/60" />
          <rect x="115" y="105" width="90" height="40" rx="6" className="stroke-muted/60" />
          <line x1="115" y1="120" x2="205" y2="120" className="stroke-muted/60" />
          <path d="M110 52 H200 M70 80 V125 H115 M245 80 V125 H205" className="stroke-muted/60" />
        </>
      );
    case "app":
      return (
        <>
          <rect x="40" y="20" width="240" height="120" rx="8" className="stroke-muted/60" />
          <line x1="40" y1="40" x2="280" y2="40" className="stroke-muted/60" />
          <circle cx="54" cy="30" r="2.5" className="stroke-muted/60" />
          <circle cx="64" cy="30" r="2.5" className="stroke-muted/60" />
          <circle cx="74" cy="30" r="2.5" className="stroke-muted/60" />
          <line x1="95" y1="40" x2="95" y2="140" className="stroke-muted/60" />
          <rect x="108" y="52" width="80" height="34" rx="5" className="stroke-accent" />
          <rect x="200" y="52" width="68" height="34" rx="5" className="stroke-muted/60" />
          <rect x="108" y="98" width="160" height="30" rx="5" className="stroke-muted/60" />
        </>
      );
    case "memory":
      return (
        <>
          <rect x="30" y="28" width="50" height="30" rx="3" className="stroke-accent" />
          <rect x="80" y="28" width="70" height="30" rx="3" className="stroke-muted/60" />
          <rect x="150" y="28" width="40" height="30" rx="3" className="stroke-accent" />
          <rect x="190" y="28" width="100" height="30" rx="3" className="stroke-muted/60" />
          <rect x="30" y="72" width="90" height="30" rx="3" className="stroke-muted/60" />
          <rect x="120" y="72" width="60" height="30" rx="3" className="stroke-accent" />
          <rect x="180" y="72" width="110" height="30" rx="3" className="stroke-muted/60" />
          <rect x="30" y="116" width="260" height="16" rx="3" className="stroke-muted/60" />
        </>
      );
    case "chip":
      return (
        <>
          <rect x="110" y="45" width="100" height="70" rx="6" className="stroke-accent" />
          <rect x="130" y="65" width="60" height="30" rx="3" className="stroke-muted/60" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} className="stroke-muted/60">
              <line x1="90" x2="110" y1={58 + i * 14} y2={58 + i * 14} />
              <line x1="210" x2="230" y1={58 + i * 14} y2={58 + i * 14} />
              <line y1="25" y2="45" x1={130 + i * 20} x2={130 + i * 20} />
              <line y1="115" y2="135" x1={130 + i * 20} x2={130 + i * 20} />
            </g>
          ))}
        </>
      );
    case "curve":
      return (
        <>
          <path d="M40 20 V130 H290" className="stroke-muted/60" />
          <path
            d="M40 30 C 90 35, 110 100, 160 115 S 250 125, 290 127"
            className="stroke-accent"
            strokeWidth="2.5"
          />
        </>
      );
    case "pipeline":
      return (
        <>
          {[20, 95, 170, 245].map((x, i) => (
            <rect
              key={x}
              x={x}
              y="60"
              width="55"
              height="40"
              rx="6"
              className={i === 3 ? "stroke-accent" : "stroke-muted/60"}
            />
          ))}
          <path d="M75 80 H95 M150 80 H170 M225 80 H245" className="stroke-muted/60" />
        </>
      );
        case "digits":
      return (
        <>
          {[0, 1, 2, 3].flatMap((r) =>
            [0, 1, 2, 3].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={50 + c * 22}
                y={30 + r * 22}
                width="18"
                height="18"
                rx="3"
                className={
                  [0, 1, 2, 3, 7, 11, 15].includes(r * 4 + c)
                    ? "stroke-accent"
                    : "stroke-muted/40"
                }
              />
            )),
          )}
          <path d="M150 80 H190" className="stroke-muted/60" />
          {[45, 80, 115].map((y) => (
            <circle
              key={y}
              cx="230"
              cy={y}
              r="10"
              className={y === 80 ? "stroke-accent" : "stroke-muted/60"}
            />
          ))}
        </>
      );
  }
}

export function ProjectVisual({ project }: { project: Project }) {
  const shot = project.screenshots?.[0];

  if (shot) {
    return (
      <Image
        src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${shot.src}`}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        className="h-auto w-full rounded-lg border border-border"
      />
    );
  }

  return (
    <div className="aspect-[2/1] overflow-hidden rounded-lg border border-border bg-surface-2">
      <svg
        viewBox="0 0 320 160"
        aria-hidden="true"
        className="size-full"
        fill="none"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Motif kind={project.visual} />
      </svg>
    </div>
  );
}