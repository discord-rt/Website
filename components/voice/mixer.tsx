"use client";

import { Bell, Pause, Play } from "lucide-react";
import { useId, useState } from "react";
import { Code } from "@/components/ui/code";
import { RattleMeter } from "./rattle-meter";
import { useMixer } from "./use-mixer";

const button = "inline-flex h-12 items-center gap-2.5 rounded-lg px-5 font-bold";

export function Mixer({ lines }: { lines: string[] }) {
  const [percent, setPercent] = useState(120);
  const [active, setActive] = useState<number[]>([]);
  const { isPlaying, toggle, ring, analyser } = useMixer(percent);
  const slider = useId();

  // The number in `set_volume(120)` follows the slider.
  const shown = lines.map((it) => (it.includes("set_volume") ? it.replace("120", String(percent)) : it));
  const Icon = isPlaying ? Pause : Play;

  return (
    <div>
      <RattleMeter analyser={analyser} />
      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        <div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                toggle();
                setActive([2]);
              }}
              className={`${button} bg-maize text-aubergine hover:bg-shell`}
            >
              <Icon className="size-4.5 fill-current" aria-hidden="true" />
              {isPlaying ? "Pause the song" : "Play the song"}
            </button>
            <button
              type="button"
              onClick={() => {
                ring();
                setActive([3]);
              }}
              className={`${button} ring-2 ring-inset ring-shell hover:bg-shell hover:text-aubergine`}
            >
              <Bell className="size-4.5" aria-hidden="true" />
              Ring the bell
            </button>
          </div>
          <div className="mt-7 max-w-[24rem]">
            <label htmlFor={slider} className="flex justify-between font-semibold">
              Volume of the call <output className="tabular-nums">{percent}%</output>
            </label>
            <input
              id={slider}
              type="range"
              min={0}
              max={200}
              step={5}
              value={percent}
              onChange={(event) => {
                setPercent(event.target.valueAsNumber);
                setActive([4]);
              }}
              className="mt-3 h-6 w-full cursor-pointer accent-maize"
            />
          </div>
        </div>
        <Code lines={shown} active={active} title="src/voice.rt" />
      </div>
    </div>
  );
}
