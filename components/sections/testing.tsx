import { Code } from "@/components/ui/code";
import { snippet } from "@/lib/highlight";
import { guide } from "@/lib/site";

const actions = [
  ["say", "writes a message"],
  ["use_command", "uses a slash command"],
  ["click", "presses a button"],
  ["submit", "sends a form"],
  ["react", "adds a reaction"],
  ["enter_voice", "joins a voice channel"],
];

export async function Testing() {
  return (
    <section aria-label="Test your bot without Discord" className="py-16 lg:py-22">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <Code lines={await snippet("test")} title="src/tests.rt" active={[11, 12]} className="max-lg:order-2" />
        <div>
          <h2 className="type-title">Test your bot without Discord</h2>
          <p className="mt-5 text-lg leading-relaxed text-soft">
            The library brings a pretend Discord. A test puts servers and users on it, runs your bot there and checks what
            it says. No token, no internet. <a href={guide("testing")} className="text-link text-shell">Testing a bot</a>
          </p>
          <p className="mt-7 font-semibold">A user in a test</p>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5">
            {actions.map(([name, about]) => (
              <div key={name} className="contents">
                <dt className="type-code text-maize">{name}</dt>
                <dd className="leading-snug">{about}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
