import { Section } from "@/components/ui/section";
import { guide } from "@/lib/site";

const topics = [
  { slug: "commands", name: "Slash commands", about: "Options, translations, suggestions while the user types, and entries in menus" },
  { slug: "framework", name: "The framework", about: "Typed options, checks for permissions, cooldowns and a /help command" },
  { slug: "forms", name: "Forms", about: "Ask for text, choices, users and files" },
  { slug: "collectors", name: "Collectors", about: "Wait for the next messages, clicks or reactions" },
  { slug: "servers", name: "Managing servers", about: "Channels, roles, webhooks, polls, AutoMod and the audit log" },
  { slug: "cache", name: "Cache", about: "What the bot knows of its servers without asking again" },
  { slug: "http", name: "Interactions over HTTP", about: "Commands without a gateway connection, with checked signatures" },
  { slug: "large-bots", name: "Large bots", about: "Shards, limits that several processes share, and a cache outside of the bot" },
  { slug: "hosting", name: "Hosting", about: "Keep a bot running with systemd or Docker" },
  { slug: "proofs", name: "What is proved", about: "What Rattle's prover accepts in the parts below the library, and what that doesn't say" },
];

export function Coverage() {
  return (
    <Section
      title="The rest of Discord’s bot API is in there too"
      intro={
        <>
          250 of Discord&apos;s 250 endpoints have a function of their own, and each of its 79 documented events has a
          type. <code className="type-code text-[0.875em] text-shell">rest.call</code> reaches any new endpoint.{" "}
          <a href={guide("coverage")} className="text-link text-shell">What it covers, in detail</a>
        </>
      }
    >
      <ul className="grid gap-x-10 md:grid-cols-2 lg:gap-x-16">
        {topics.map(({ slug, name, about }) => (
          <li key={slug} className="border-t border-line">
            <a href={guide(slug)} className="group block py-5">
              <span className="text-xl font-bold decoration-maize decoration-2 underline-offset-4 group-hover:underline">{name}</span>
              <span className="mt-1 block max-w-[32rem] leading-snug text-soft">{about}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
