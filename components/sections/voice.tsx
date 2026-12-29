import { Section } from "@/components/ui/section";
import { Mixer } from "@/components/voice/mixer";
import { snippet } from "@/lib/highlight";
import { guide } from "@/lib/site";

export async function VoiceSection() {
  return (
    <Section
      title="Play sound in voice channels"
      intro={
        <>
          A Discord bot can play MP3 and Opus files, queue them, and mix up to 16 sounds over another. Here your browser
          plays the part of the bot, with a bell over the music.{" "}
          <a href={guide("voice")} className="text-link text-shell">Playing sound</a>
        </>
      }
    >
      <Mixer lines={await snippet("bell")} />
      <p className="mt-6 max-w-[42rem] text-[0.9375rem] text-soft">
        Voice is new. On the real Discord it has only been in a few short calls, and no expert has reviewed its
        encryption.
      </p>
    </Section>
  );
}
