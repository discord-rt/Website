import type { Ref } from "react";
import { cn } from "@/lib/utils";

const segments = [
  { x: 637, y: 403, width: 182, height: 87, r: 40, turn: 0 },
  { x: 655, y: 505, width: 154, height: 79, r: 38, turn: -6 },
  { x: 685, y: 599, width: 122, height: 74, r: 36, turn: -12 },
  { x: 725, y: 687, width: 84, height: 64, r: 30, turn: -17 },
];

type MarkProps = {
  className?: string;
  /** The color of the rattle, as a class. */
  rattle?: string;
  ref?: Ref<SVGSVGElement>;
};

/** The R, and the T whose stem is a rattle. Each segment has a `data-segment`, so that it can shake. */
export function Mark({ className, rattle = "fill-maize", ref }: MarkProps) {
  return (
    <svg ref={ref} viewBox="101 284 822 474" className={cn("overflow-visible", className)} aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M101 284H360C450 284 503 342 503 415C503 470 472 512 422 530L515 708H363L288 553H237V708H101ZM237 381V459H326A39 39 0 0 0 326 381Z"
      />
      <rect x="533" y="284" width="390" height="100" fill="currentColor" />
      {segments.map(({ r, turn, ...it }) => (
        <g key={it.y} data-segment className="[transform-box:fill-box] origin-center">
          <rect {...it} rx={r} className={rattle} transform={`rotate(${turn} ${it.x + it.width / 2} ${it.y + it.height / 2})`} />
        </g>
      ))}
    </svg>
  );
}

/** `isPlain` is for bright backgrounds, where the letters all have one color. */
export function Wordmark({ isPlain, className }: { isPlain?: boolean; className?: string }) {
  return (
    <span className={cn("type-wide inline-flex items-start text-[1.375rem]", className)}>
      <span className="sr-only">discord.rt</span>
      <span aria-hidden="true" className="leading-[0.7]" style={{ textBoxTrim: "trim-both", textBoxEdge: "cap alphabetic" } as React.CSSProperties}>
        DISCORD<span className={isPlain ? undefined : "text-maize"}>.</span>
      </span>
      <Mark className={cn("ml-[0.05em] h-[0.768em] w-auto", !isPlain && "text-coral")} rattle={isPlain ? "fill-current" : undefined} />
    </span>
  );
}
