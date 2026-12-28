import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = { id?: string; title: string; intro?: ReactNode; children: ReactNode; className?: string };

/** A part of the page with a title, and some words about it. */
export function Section({ id, title, intro, children, className }: SectionProps) {
  return (
    <section id={id} aria-label={title} className={cn("scroll-mt-4 py-16 lg:py-22", className)}>
      <div className="wrap">
        <div className="max-w-[44rem]">
          <h2 className="type-title">{title}</h2>
          {intro && <div className="mt-5 max-w-[36rem] text-lg leading-relaxed text-soft">{intro}</div>}
        </div>
        <div className="mt-10 lg:mt-12">{children}</div>
      </div>
    </section>
  );
}
