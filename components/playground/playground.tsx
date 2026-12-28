"use client";

import { Hash, SendHorizontal } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { Code } from "@/components/ui/code";
import { type CommandName, type Entry, type Trace, VOTE_TIME, commands, names, run, voteLines } from "./bot";
import { ChatMessage } from "./chat-message";

type PlaygroundProps = { code: Record<CommandName, string[]>; onAnswer: () => void };

type NewEntry = Entry extends infer T ? (T extends Entry ? Omit<T, "id"> : never) : never;

/** What was said before the visitor came. */
const before: Entry[] = [
  { id: 0, kind: "bot", to: "/cookie bob", text: "🍪 A cookie for bob" },
  { id: 1, kind: "bot", to: "/roll 20", text: "🎲 17 of 20" },
  { id: 2, kind: "bot", to: "/ping", text: "Pong!" },
];
/** So that somebody who writes a lot doesn't fill the memory. */
const MOST = 60;

/** A channel with a bot in it. The code beside it shows the lines that made the last answer. */
export function Playground({ code, onAnswer }: PlaygroundProps) {
  const [entries, setEntries] = useState(before);
  const [trace, setTrace] = useState<Trace>({ command: "ping", lines: [2] });
  const [draft, setDraft] = useState("");
  const [hint, setHint] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const nextId = useRef(before.length);
  const cookies = useRef<number[]>([]);
  const clicks = useRef(new Map<number, number>());
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());

  useEffect(() => {
    const all = timers.current;
    return () => all.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [entries.length]);

  useEffect(() => {
    const line = panel.current?.querySelector<HTMLElement>("[data-active]");
    const pre = line?.closest("pre");
    if (!line || !pre) return;
    // Only the code scrolls. `scrollIntoView` would move the page too.
    const top = line.getBoundingClientRect().top - pre.getBoundingClientRect().top + pre.scrollTop;
    pre.scrollTo({ top: Math.max(0, top - pre.clientHeight / 3) });
  }, [trace]);

  function add(entry: NewEntry) {
    const id = nextId.current++;
    setEntries((all) => [...all, { ...entry, id } as Entry].slice(-MOST));
    return id;
  }

  function use(name: CommandName, given = "") {
    // The cookie needs somebody to get it.
    const option = given || (name === "cookie" ? "ann" : "");
    const answer = run(name, option, cookies.current);
    if ("problem" in answer) return setHint(answer.problem);
    const { lines, ...rest } = answer;
    const id = add({ kind: "bot", to: `${commands[name].usage} ${option}`.trim(), ...rest });
    setTrace({ command: name, lines });
    setHint("");
    setDraft("");
    onAnswer();
    if (name === "vote") {
      clicks.current.set(id, 0);
      const timer = setTimeout(() => endVote(id), VOTE_TIME);
      timers.current.add(timer);
    }
  }

  function vote(entry: Entry, animal: "cats" | "dogs") {
    clicks.current.set(entry.id, (clicks.current.get(entry.id) ?? 0) + 1);
    add({ kind: "bot", to: "your click", text: `You voted for ${animal}.`, isHidden: true });
    setTrace({ command: "vote", lines: voteLines.click });
    onAnswer();
  }

  function endVote(id: number) {
    const text = `The vote is over. Clicks: ${clicks.current.get(id) ?? 0}`;
    clicks.current.delete(id);
    setEntries((all) => all.map((it) => (it.id === id && it.kind === "bot" ? { ...it, text, vote: "over" } : it)));
    // Only if the code of the vote is still what people look at.
    setTrace((now) => (now.command === "vote" ? { command: "vote", lines: voteLines.over } : now));
    onAnswer();
  }

  function send(event: FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    if (!text.startsWith("/")) {
      add({ kind: "user", text });
      setDraft("");
      return setHint("This bot only answers commands. Type / to see them.");
    }
    const [word, ...options] = text.slice(1).split(/\s+/);
    // As in Discord, the start of a name is enough if only one command fits.
    const fitting = names.filter((it) => it.startsWith(word.toLowerCase()));
    if (word === "" || fitting.length !== 1) return setHint(`This bot knows ${names.map((it) => `/${it}`).join(", ")}.`);
    use(fitting[0], options.join(" "));
  }

  const typed = draft.startsWith("/") ? draft.slice(1).split(/\s/)[0].toLowerCase() : "";
  const shown = names.filter((it) => it.startsWith(typed));

  return (
    <div>
      <div ref={panel} className="on-dark grid overflow-hidden rounded-xl bg-panel lg:h-[28rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <section aria-label="Try the bot" className="flex h-[27rem] min-h-0 flex-col lg:h-auto">
          <h2 className="flex min-h-11 items-center gap-1.5 border-b border-line px-5 font-bold">
            <Hash className="size-4 text-soft" aria-hidden="true" /> general
          </h2>
          <div ref={log} role="log" aria-label="Messages" tabIndex={0} className="flex-1 overflow-y-auto overscroll-contain -outline-offset-3">
            <div className="flex min-h-full flex-col justify-end gap-4 p-5">
              {entries.map((it) => (
                <ChatMessage key={it.id} entry={it} onVote={vote} />
              ))}
            </div>
          </div>
          <div className="px-4 pb-4">
            <p role="status" className="min-h-6 px-1 pb-1.5 text-sm text-maize">{hint}</p>
            <div className="flex flex-wrap gap-1.5 pb-2.5">
              {shown.map((it) => (
                <button
                  key={it}
                  type="button"
                  title={commands[it].about}
                  onClick={() => use(it)}
                  className="rounded-md bg-line px-3 py-1.5 text-[0.9375rem] font-semibold hover:bg-maize hover:text-aubergine"
                >
                  {commands[it].usage}
                </button>
              ))}
            </div>
            <form onSubmit={send} className="flex items-center rounded-lg bg-code focus-within:ring-2 focus-within:ring-maize">
              <input
                value={draft}
                onChange={(event) => {
                  setDraft(event.target.value);
                  setHint("");
                }}
                aria-label="Message to general"
                placeholder="Type /roll 20"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                maxLength={200}
                className="h-12 min-w-0 flex-1 bg-transparent px-4 text-base placeholder:text-soft focus:outline-none"
              />
              <button type="submit" aria-label="Send" className="mr-1 flex size-10 items-center justify-center rounded-md text-soft hover:text-shell">
                <SendHorizontal className="size-4.5" aria-hidden="true" />
              </button>
            </form>
          </div>
        </section>
        <Code
          key={trace.command}
          lines={code[trace.command]}
          active={trace.lines}
          title={`src/commands/${trace.command}.rt`}
          className="rounded-none max-lg:max-h-[24rem]"
        />
      </div>
      <p className="mt-4 px-1 text-[0.9375rem] text-soft">
        The channel is a simulation in your browser. The code is real, and the marked lines are the ones that made the last answer.
      </p>
    </div>
  );
}
