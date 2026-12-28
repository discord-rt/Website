"use client";

import { Check, Copy } from "lucide-react";
import { useRef, useState } from "react";

/** Commands for a terminal, with a button that copies them. */
export function CommandBlock({ children }: { children: string }) {
  const [isCopied, setIsCopied] = useState(false);
  const pre = useRef<HTMLPreElement>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(children);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 1500);
    } catch {
      // Without the clipboard, the text is at least selected.
      if (pre.current) getSelection()?.selectAllChildren(pre.current);
    }
  }

  const Icon = isCopied ? Check : Copy;
  return (
    <div className="flex items-start rounded-lg bg-code">
      <pre ref={pre} tabIndex={0} aria-label="Commands" className="type-code min-w-0 flex-1 overflow-x-auto rounded-lg px-5 py-4 text-shell">{children}</pre>
      <button
        type="button"
        onClick={copy}
        className="m-1.5 flex size-10 shrink-0 items-center justify-center rounded-md text-soft hover:bg-panel hover:text-shell"
      >
        <Icon className={isCopied ? "size-4 text-maize" : "size-4"} aria-hidden="true" />
        <span className="sr-only" aria-live="polite">{isCopied ? "Copied" : "Copy the commands"}</span>
      </button>
    </div>
  );
}
