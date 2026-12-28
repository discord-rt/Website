# discord.rt website

The main site of [discord.rt](https://github.com/discord-rt/discord.rt), a Discord bot library for Rattle. The guides are in [Docs](https://github.com/discord-rt/Docs).

It is made with Next.js, React, TypeScript and Tailwind CSS, like the docs, and has the same colors and fonts. The build writes plain files, so any web server can have them.

## Work on it

```sh
pnpm install
pnpm dev          # http://localhost:3000
pnpm typecheck
pnpm build        # writes the site to out/
pnpm preview      # http://localhost:4174, after a build
```

| Folder | What is in it |
|---|---|
| `app` | The page, its colors (`globals.css`) and the page for wrong addresses |
| `app/sitemap.ts`, `app/robots.ts` | What search engines read. A new page needs a line in `sitemap.ts` |
| `components/sections` | One file for each part of the page |
| `components/playground` | The channel at the top. `bot.ts` is what the bot does |
| `components/blocks` | The message whose parts show their code |
| `components/voice` | The song, the bell and the rattle that moves with them |
| `components/ui` | What all parts share: `Code`, `CommandBlock`, `Section`, `Tabs`, `ButtonLink` |
| `content/code` | The Rattle code that the page shows |

## Changing the code on the page

Some components mark lines of `content/code` by their number: `bot.ts`, `block-explorer.tsx`, `mixer.tsx` and `testing.tsx`. After a change in a `.rt` file, look at the numbers there. `bot.ts` also repeats what the bot says.

Nothing here compiles those files, so try a change in a bot first.

## A new version of the library

The page asks GitHub for the newest release when somebody opens it, so the install commands and the footer follow by themselves. A tag without a release on GitHub doesn't count.

`VERSION` in `lib/site.ts` is what the page shows until GitHub answers, or if it doesn't. Change it now and then, and compare the numbers in `components/sections/coverage.tsx` with the library's `docs/PARITY.md`.

## Put it online

Serve the folder `out`.

| Variable for the build | Without it |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://discordrt.com` |
| `NEXT_PUBLIC_DOCS_URL` | `https://docs.discordrt.com` |

## Others' work

`lib/rattle.tmLanguage.json` colors the Rattle code. It comes from [rattle-vscode](https://github.com/saadfikri/rattle-vscode), under the Apache License 2.0.
