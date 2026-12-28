"use client";

import { ChevronDown } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Mark } from "@/components/logo";
import { Code } from "@/components/ui/code";
import { cn } from "@/lib/utils";

/** The lines of content/code/welcome.rt that make each part. */
const parts = {
  color: { name: "The color", lines: [10] },
  title: { name: "The title", lines: [3] },
  text: { name: "The text", lines: [7] },
  picture: { name: "The picture", lines: [4, 5, 19] },
  line: { name: "The line", lines: [12] },
  button: { name: "The button", lines: [8, 13] },
  rules: { name: "The part that folds", lines: [14, 18] },
};
type Part = keyof typeof parts;

const inWords = (lines: number[]) => (lines.length === 1 ? `line ${lines[0]}` : `lines ${lines.slice(0, -1).join(", ")} and ${lines.at(-1)}`);

/** A message and its code. Pointing at a part of the message marks the lines that make it. */
export function BlockExplorer({ lines }: { lines: string[] }) {
  const [part, setPart] = useState<Part>("title");
  const [isOpen, setIsOpen] = useState(false);

  const mark = (name: Part) => ({
    onPointerEnter: () => setPart(name),
    onClick: () => setPart(name),
    onFocus: () => setPart(name),
    "data-on": part === name || undefined,
  });
  /** For parts that nobody can press, so that the keyboard reaches them too. */
  const still = (name: Part) => ({ ...mark(name), tabIndex: 0, role: "group", "aria-label": parts[name].name });
  const ring = "rounded-sm outline-maize outline-offset-6 data-on:outline-2";

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
      <div className="lg:pt-6">
        <div className="flex gap-3.5">
          <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-coral text-aubergine">
            <Mark className="w-6" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-bold">my_bot</p>
            <div className="mt-2 flex overflow-hidden rounded-lg bg-panel">
              <div {...still("color")} className="w-4 shrink-0 bg-maize -outline-offset-3 data-on:shadow-[inset_0_0_0_3px_var(--color-shell)]" />
              <div className="min-w-0 flex-1 p-4 sm:p-6">
                <div className="flex justify-between gap-4 sm:gap-5">
                  <div>
                    <div {...still("title")} className={cn(ring, "text-2xl font-bold leading-tight max-[359px]:text-xl")}>Welcome, Ann</div>
                    <div {...still("text")} className={cn(ring, "mt-4")}>Good to have you here.</div>
                  </div>
                  <div {...still("picture")} className={cn(ring, "size-20 shrink-0 max-[359px]:size-11")}>
                    <Picture />
                  </div>
                </div>
                <div {...still("line")} className={cn(ring, "my-6 py-1")}>
                  <div className="h-px bg-soft/40" />
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span>Ready?</span>
                  <Pressable {...mark("button")} className={ring} />
                </div>
              </div>
            </div>
            <div className="mt-3 rounded-lg bg-panel">
              <button
                type="button"
                {...mark("rules")}
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-controls="rules"
                className="flex w-full items-center justify-between rounded-lg px-5 py-3.5 font-bold outline-maize -outline-offset-2 data-on:outline-2"
              >
                Rules
                <ChevronDown className={cn("size-5 text-soft transition-transform", isOpen && "rotate-180")} aria-hidden="true" />
              </button>
              <p id="rules" hidden={!isOpen} className="px-5 pt-1 pb-4">Be kind.</p>
            </div>
          </div>
        </div>
        <p className="mt-6 text-[0.9375rem] text-soft lg:pl-14.5" aria-live="polite">
          {parts[part].name} comes from {inWords(parts[part].lines)}. Point at another part to see its code.
        </p>
      </div>
      <Code lines={lines} active={parts[part].lines} title="src/welcome.rt" />
    </div>
  );
}

function Pressable({ className, ...props }: { className?: string; children?: ReactNode }) {
  const [isPressed, setIsPressed] = useState(false);
  return (
    <span onClick={() => setIsPressed(true)}>
      <button type="button" {...props} className={cn("h-10 bg-[#1f7a45] px-5 font-bold text-white hover:bg-[#1a693b]", className)}>
        {isPressed ? "Started" : "Start"}
      </button>
    </span>
  );
}

/** Stands for the picture ann.png. */
function Picture() {
  return (
    <svg viewBox="0 0 80 80" className="size-full rounded-md" aria-hidden="true">
      <rect width="80" height="80" fill="#ff6b60" />
      <circle cx="52" cy="34" r="15" fill="#ffc857" />
      <path d="M0 54c14-14 30-12 44 0s24 10 36 2v24H0Z" fill="#7a2f33" />
      <path d="M0 68c20-9 44-8 80 2v10H0Z" fill="#160d0e" />
    </svg>
  );
}
