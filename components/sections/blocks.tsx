import { BlockExplorer } from "@/components/blocks/block-explorer";
import { Section } from "@/components/ui/section";
import { snippet } from "@/lib/highlight";
import { guide } from "@/lib/site";

export async function Blocks() {
  return (
    <Section
      title="Messages with buttons, pictures and more"
      intro={
        <>
          Texts, pictures, buttons and parts that fold, put together in Rattle. The library checks how many
          there are, and how long, before it sends them.{" "}
          <a href={guide("components")} className="text-link text-shell">All blocks</a>
        </>
      }
    >
      <BlockExplorer lines={await snippet("welcome")} />
    </Section>
  );
}
