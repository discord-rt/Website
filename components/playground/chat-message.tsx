import { EyeOff } from "lucide-react";
import { Mark } from "@/components/logo";
import type { Entry } from "./bot";

type ChatMessageProps = { entry: Entry; onVote: (entry: Entry, animal: "cats" | "dogs") => void };

export function ChatMessage({ entry, onVote }: ChatMessageProps) {
  const isBot = entry.kind === "bot";
  return (
    <div className="arrive flex gap-3">
      <span
        aria-hidden="true"
        className={`flex size-9 shrink-0 items-center justify-center rounded-full ${isBot ? "bg-coral text-aubergine" : "bg-line font-bold text-shell"}`}
      >
        {isBot ? <Mark className="w-5" /> : "Y"}
      </span>
      <div className="min-w-0 flex-1 leading-snug">
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className="font-bold">{isBot ? "my_bot" : "You"}</span>
          {isBot && <span className="text-sm text-soft">answers {entry.to}</span>}
        </p>
        <p className="mt-0.5 wrap-anywhere">{entry.text}</p>
        {isBot && entry.vote === "open" && (
          <div className="mt-2.5 flex gap-2">
            {(["cats", "dogs"] as const).map((animal) => (
              <button
                key={animal}
                type="button"
                onClick={() => onVote(entry, animal)}
                className="h-9 rounded-md bg-shell px-4 text-[0.9375rem] font-bold text-aubergine hover:bg-maize"
              >
                {animal === "cats" ? "Cats" : "Dogs"}
              </button>
            ))}
          </div>
        )}
        {isBot && entry.isHidden && (
          <p className="mt-1 flex items-center gap-1.5 text-sm text-soft">
            <EyeOff className="size-3.5 shrink-0" aria-hidden="true" /> Only you can see this
          </p>
        )}
      </div>
    </div>
  );
}
