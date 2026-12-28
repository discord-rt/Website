import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type CodeProps = {
  /** HTML for each line, from `snippet`. */
  lines: string[];
  title: string;
  /** The lines that matter now, counted from 1. */
  active?: number[];
  /** What goes on the right of the title. */
  aside?: ReactNode;
  className?: string;
};

export function Code({ lines, title, active = [], aside, className }: CodeProps) {
  return (
    <figure className={cn("code on-dark flex min-w-0 flex-col overflow-hidden rounded-lg bg-code", className)}>
      <figcaption className="type-code flex min-h-11 items-center justify-between gap-4 border-b border-line px-5 text-soft">
        <span>{title}</span>
        {aside}
      </figcaption>
      <pre tabIndex={0} aria-label={`Code in ${title}`} className="type-code flex-1 overflow-auto py-4 -outline-offset-3">
        <code className="block w-max min-w-full">
          {lines.map((html, index) => (
            <span
              key={index}
              data-active={active.includes(index + 1) || undefined}
              className="block border-l-3 border-transparent pl-4.5 pr-5 transition-colors duration-200 data-active:border-maize data-active:bg-maize/14"
              dangerouslySetInnerHTML={{ __html: html || " " }}
            />
          ))}
        </code>
      </pre>
    </figure>
  );
}
