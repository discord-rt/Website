"use client";

import { useEffect, useRef } from "react";

const COUNT = 18;
/** Browsers shorten long numbers in styles, and React then finds other ones than it wrote. */
const round = (value: number) => Math.round(value * 100) / 100;
const segments = Array.from({ length: COUNT }, (_, index) => ({
  height: round(100 - index * 3.9),
  turn: round(Math.sin(index * 1.9) * 3.5),
}));

type RattleMeterProps = { analyser: () => AnalyserNode | null };

/** The rattle of the logo on its side. Each segment moves with one part of the sound, low on the left. */
export function RattleMeter({ analyser }: RattleMeterProps) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bars = [...root.current.children] as HTMLElement[];
    const levels = new Uint8Array(256);
    let frame = 0;
    const draw = () => {
      frame = requestAnimationFrame(draw);
      const it = analyser();
      if (!it) return;
      it.getByteFrequencyData(levels);
      bars.forEach((bar, index) => {
        // Steps that grow, since ears hear pitch like that.
        const level = levels[Math.round(1.28 ** index)] / 255;
        bar.style.transform = `scaleY(${0.5 + level * 0.75}) rotate(${segments[index].turn * (1 - level * 2)}deg)`;
      });
    };
    // It only runs while somebody can see it.
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) draw();
    });
    watcher.observe(root.current);
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
    };
  }, [analyser]);

  return (
    <div ref={root} aria-hidden="true" className="flex h-36 items-center gap-1 sm:h-48 sm:gap-2">
      {segments.map(({ height, turn }, index) => (
        <span
          key={index}
          className="min-w-0 flex-1 rounded-[40%/22%] bg-maize"
          style={{ height: `${height}%`, transform: `scaleY(0.5) rotate(${turn}deg)` }}
        />
      ))}
    </div>
  );
}
