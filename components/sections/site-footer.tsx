"use client";

import { Wordmark } from "@/components/logo";
import { DOCS_URL, REPOSITORY, guide } from "@/lib/site";
import { useNewestTag } from "@/lib/use-newest-tag";

const links = (tag: string) => [
  ["Docs", DOCS_URL],
  ["API reference", `${DOCS_URL}/reference`],
  ["Example bots", guide("examples")],
  [`Changelog, ${tag}`, guide("changelog")],
  ["GitHub", REPOSITORY],
  ["Report a security problem", `${REPOSITORY}/blob/${tag}/SECURITY.md`],
];

export function SiteFooter() {
  const tag = useNewestTag();
  return (
    <footer className="border-t border-line">
      <div className="wrap grid gap-x-16 gap-y-10 py-14 lg:grid-cols-[1fr_auto]">
        <div>
          <Wordmark className="text-[1.75rem]" />
          <p className="mt-6 max-w-[30rem] text-[0.9375rem] text-soft">
            An unofficial project under the Apache License 2.0. It has nothing to do with Discord Inc. or Anthropic.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid gap-x-12 gap-y-2.5 sm:grid-cols-2">
            {links(tag).map(([name, href]) => (
              <li key={name}>
                <a href={href} className="font-medium decoration-maize decoration-2 underline-offset-4 hover:underline">{name}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
