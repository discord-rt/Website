import { RATTLE, guide } from "@/lib/site";

const facts = [
  {
    title: "Rattle is a research preview",
    text: "Nobody maintains it, and nobody has audited its security or this library's. Don't use them for anything that matters.",
    link: { href: RATTLE, name: "Rattle on GitHub" },
  },
  {
    title: "The encryption is its own",
    text: "The library brings a TLS 1.3 client in Rattle that no expert has reviewed. Until one has, let stunnel do the encryption.",
    link: { href: guide("tunnel"), name: "Set up the tunnel" },
  },
  {
    title: "Bots run on x86-64 Linux",
    text: "On a Mac or on Windows, Docker does that for you. Windows support is new, and has only been tested with Wine so far.",
    link: { href: guide("hosting"), name: "Where to host a bot" },
  },
];

export function KnowFirst() {
  return (
    <section aria-label="Know this first" className="on-bright bg-maize py-16 lg:py-20">
      <div className="wrap">
        <h2 className="type-title">Know this before you build on it</h2>
        <div className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-3">
          {facts.map(({ title, text, link }) => (
            <div key={title}>
              <h3 className="text-xl font-bold leading-tight">{title}</h3>
              <p className="mt-2.5 leading-relaxed">{text}</p>
              <a href={link.href} className="text-link mt-3 inline-block">{link.name}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
