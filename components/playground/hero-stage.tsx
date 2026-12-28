"use client";

import { useCallback, useEffect, useRef } from "react";
import { Mark } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { DOCS_URL } from "@/lib/site";
import type { CommandName } from "./bot";
import { Playground } from "./playground";
import { shake } from "./shake";

/** The top of the page. The rattle in the big letters shakes each time the bot answers. */
export function HeroStage({ code }: { code: Record<CommandName, string[]> }) {
  const mark = useRef<SVGSVGElement>(null);
  const rattle = useCallback(() => shake(mark.current), []);

  useEffect(() => {
    const timer = setTimeout(rattle, 700);
    return () => clearTimeout(timer);
  }, [rattle]);

  return (
    <div className="wrap pb-10">
      <div className="grid items-end gap-x-10 pt-6 pb-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:pt-8 lg:pb-12">
        <div>
          <h1 className="type-wide text-[clamp(2.35rem,0.9rem+5.5vw,6rem)] sm:whitespace-nowrap">
            Write Discord
            <br />
            bots in Rattle
          </h1>
          <p className="mt-6 max-w-[38rem] text-lg font-medium leading-normal lg:text-xl lg:leading-normal">
            discord.rt is a library for slash commands, messages, voice and the rest of Discord&apos;s bot API. All of it
            is Rattle, down to the encryption.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="#start">Make your first bot</ButtonLink>
            <ButtonLink href={DOCS_URL} look="outline">Read the docs</ButtonLink>
          </div>
        </div>
        <div onPointerEnter={rattle} className="max-lg:hidden">
          <Mark ref={mark} className="mb-1 w-[clamp(16rem,25vw,23rem)]" />
        </div>
      </div>
      <Playground code={code} onAnswer={rattle} />
    </div>
  );
}
