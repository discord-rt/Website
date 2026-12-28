import type { ReactNode } from "react";
import { CommandBlock } from "@/components/ui/command-block";
import { Section } from "@/components/ui/section";
import { TabPanel, Tabs } from "@/components/ui/tabs";
import { REPOSITORY, TAG, guide } from "@/lib/site";

function Step({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <li className="grid gap-x-8 gap-y-4 border-t border-line py-8 md:grid-cols-[2.5rem_minmax(0,4fr)_minmax(0,7fr)]">
      <span aria-hidden="true" className="type-wide text-3xl text-coral max-md:hidden">{number}</span>
      <h3 className="text-xl font-bold leading-tight">{title}</h3>
      <div className="min-w-0 space-y-4 [&_p]:text-soft">{children}</div>
    </li>
  );
}

const install = `git clone --depth 1 --branch ${TAG} ${REPOSITORY}.git
discord.rt/toolchain/install.sh`;

/** The scripts for Windows came after the tag, so this gets the newest state. */
const installOnWindows = `git clone --depth 1 ${REPOSITORY}.git
discord.rt\\toolchain\\install.bat`;

const portal = (
  <a href="https://discord.com/developers/applications" className="text-link text-shell">Discord&apos;s developer portal</a>
);

export function Start() {
  return (
    <Section
      id="start"
      title="Get a bot running"
      intro="You need Git, a Discord account, and Docker running on a Mac, x86-64 Linux, or Windows 10 or 11."
    >
      <Tabs names={["Mac or Linux", "Windows", "Claude Code"]}>
        <TabPanel name="Mac or Linux">
          <ol>
            <Step number={1} title="Install the compiler">
              <CommandBlock>{install}</CommandBlock>
              <p>Once for each computer. The compiler lives in Docker.</p>
            </Step>
            <Step number={2} title="Make a project">
              <CommandBlock>{"discord.rt/toolchain/new_bot.sh my_bot\ncd my_bot"}</CommandBlock>
              <p>It has two commands and a test in it already.</p>
            </Step>
            <Step number={3} title="Run the test, then the bot">
              <CommandBlock>{"./bot.sh test\n./bot.sh run"}</CommandBlock>
              <p>
                The test needs no token. For the bot, make one in {portal} and put its token in <code className="type-code text-shell">.env</code>.
                The first build takes some minutes.
              </p>
            </Step>
          </ol>
          <p className="border-t border-line pt-8">
            <a href={guide("first-bot")} className="text-link">The whole tutorial</a> has each click in the portal, and what to do when something goes wrong.
          </p>
        </TabPanel>
        <TabPanel name="Windows">
          <ol>
            <Step number={1} title="Install the compiler">
              <CommandBlock>{installOnWindows}</CommandBlock>
              <p>Once for each computer, in PowerShell or the command prompt. Start Docker Desktop first.</p>
            </Step>
            <Step number={2} title="Make a project">
              <CommandBlock>{"discord.rt\\toolchain\\new_bot.bat my_bot\ncd my_bot"}</CommandBlock>
              <p>It has two commands and a test in it already.</p>
            </Step>
            <Step number={3} title="Run the test, then the bot">
              <CommandBlock>{".\\bot.bat test\n.\\bot.bat run"}</CommandBlock>
              <p>
                The test needs no token. For the bot, make one in {portal} and put its token in <code className="type-code text-shell">.env</code>.
                The first build takes some minutes.
              </p>
            </Step>
          </ol>
          <p className="border-t border-line pt-8">
            Windows support is new, and has only been tested with Wine so far.{" "}
            <a href={`${REPOSITORY}/issues`} className="text-link">Tell us if something doesn&apos;t work</a>, or read <a href={guide("first-bot")} className="text-link">the whole tutorial</a>.
          </p>
        </TabPanel>
        <TabPanel name="Claude Code">
          <ol>
            <Step number={1} title="Install the compiler">
              <CommandBlock>{install}</CommandBlock>
              <p>Once for each computer, in your terminal. On Windows, use the first step under Windows.</p>
            </Step>
            <Step number={2} title="Add the skill">
              <CommandBlock>{"/plugin marketplace add discord-rt/discord.rt\n/plugin install discord-bot@discord-rt\n/reload-plugins"}</CommandBlock>
              <p>Write these in Claude Code.</p>
            </Step>
            <Step number={3} title="Say what you want">
              <CommandBlock>make me a Discord bot</CommandBlock>
              <p>
                It asks what the bot should do, writes a plan, and builds and tests the bot once you approve. It never asks
                for your token.
              </p>
            </Step>
          </ol>
          <p className="border-t border-line pt-8">
            <a href={guide("claude-code")} className="text-link">More about the skill</a>, and what it can&apos;t make.
          </p>
        </TabPanel>
      </Tabs>
    </Section>
  );
}
