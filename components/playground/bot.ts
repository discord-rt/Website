/** What the bot of the playground does. It follows the code in content/code, which stands beside it. */

export const commands = {
  ping: { usage: "/ping", about: "Says pong" },
  roll: { usage: "/roll", about: "Rolls a die" },
  cookie: { usage: "/cookie", about: "Gives a cookie" },
  vote: { usage: "/vote", about: "Asks everybody" },
} as const;

export type CommandName = keyof typeof commands;
export const names = Object.keys(commands) as CommandName[];

/** The lines of code that did something, for the panel beside the chat. */
export type Trace = { command: CommandName; lines: number[] };

export type Entry =
  | { id: number; kind: "user"; text: string }
  | { id: number; kind: "bot"; to: string; text: string; isHidden?: boolean; vote?: "open" | "over" };

type Answer = { text: string; isHidden?: boolean; vote?: "open"; lines: number[] };

const COOLDOWN = { time: 10_000, uses: 2 };

/** `cookies` has the times of the last uses, and gets this one. */
export function run(name: CommandName, option: string, cookies: number[], now = Date.now()): Answer | { problem: string } {
  switch (name) {
    case "ping":
      return { text: "Pong!", lines: [2] };
    case "roll": {
      const sides = option === "" ? 6 : Number(option);
      // Discord itself refuses these, so the bot never hears of them.
      if (!Number.isInteger(sides) || sides < 2 || sides > 100) return { problem: "sides has to be a whole number from 2 to 100." };
      return { text: `🎲 ${1 + Math.floor(Math.random() * sides)} of ${sides}`, lines: [6, 7] };
    }
    case "cookie": {
      while (cookies.length && cookies[0] <= now) cookies.shift();
      if (cookies.length >= COOLDOWN.uses) {
        const wait = Math.ceil((cookies[0] - now) / 1000);
        return { text: `That is too often. Try again in ${wait} second${wait === 1 ? "" : "s"}.`, isHidden: true, lines: [7] };
      }
      cookies.push(now + COOLDOWN.time);
      return { text: `🍪 A cookie for ${option.replace(/^@/, "")}`, lines: [4, 5] };
    }
    case "vote":
      return { text: "Cats or dogs? You have 20 seconds.", vote: "open", lines: [5, 6, 7] };
  }
}

export const VOTE_TIME = 20_000;
export const voteLines = { click: [14, 15, 16], over: [19, 20, 21] };
