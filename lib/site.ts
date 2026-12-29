/** The release that this site describes. The page shows its tag until it knows the newest one, see `use-newest-tag.ts`. */
export const VERSION = "2.2.0";
export const TAG = `v${VERSION}`;
export const REPOSITORY = "https://github.com/discord-rt/discord.rt";
export const NEWEST_RELEASE = "https://api.github.com/repos/discord-rt/discord.rt/releases/latest";
export const RATTLE = "https://github.com/anthropics/rattle";
/** With `www`, since discordrt.com leads there. Search engines need the address that answers itself. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.discordrt.com";
/** What search engines and chats show below the title. */
export const DESCRIPTION =
  "discord.rt is an open-source library for writing Discord bots in Rattle: slash commands, buttons, voice and tests. For Linux, Mac and Windows, with Docker.";
export const DOCS_URL = process.env.NEXT_PUBLIC_DOCS_URL ?? "https://docs.discordrt.com";

/** The address of a guide, by its name in the docs. */
export const guide = (slug: string) => `${DOCS_URL}/docs/${slug}`;
