/** The release that this site describes. The commands under "Get started" use its tag. */
export const VERSION = "2.1.2";
export const TAG = `v${VERSION}`;
export const REPOSITORY = "https://github.com/discord-rt/discord.rt";
export const RATTLE = "https://github.com/anthropics/rattle";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://discordrt.com";
export const DOCS_URL = process.env.NEXT_PUBLIC_DOCS_URL ?? "https://docs.discordrt.com";

/** The address of a guide, by its name in the docs. */
export const guide = (slug: string) => `${DOCS_URL}/docs/${slug}`;
