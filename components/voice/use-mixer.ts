"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { makeBell, makeSong } from "./sound";

type Desk = { audio: AudioContext; volume: GainNode; analyser: AnalyserNode; bell: AudioBuffer; song: AudioBufferSourceNode };

function open(percent: number): Desk {
  const audio = new AudioContext();
  const volume = new GainNode(audio, { gain: percent / 100 });
  const analyser = new AnalyserNode(audio, { fftSize: 512, smoothingTimeConstant: 0.75 });
  volume.connect(new DynamicsCompressorNode(audio, { threshold: -8, ratio: 12 })).connect(analyser).connect(audio.destination);
  // `volume(30)`, as in the code beside it.
  const song = new AudioBufferSourceNode(audio, { buffer: makeSong(audio), loop: true });
  song.connect(new GainNode(audio, { gain: 0.3 })).connect(volume);
  return { audio, volume, analyser, bell: makeBell(audio), song };
}

/** Plays the song and the bell. There is no sound before somebody presses a button. */
export function useMixer(percent: number) {
  const desk = useRef<Desk | null>(null);
  const songGate = useRef<"new" | "on" | "off">("new");
  const [isPlaying, setIsPlaying] = useState(false);

  const get = useCallback(() => {
    desk.current ??= open(percent);
    void desk.current.audio.resume();
    return desk.current;
  }, [percent]);

  useEffect(() => {
    const it = desk.current;
    // It glides there, so that nothing clicks.
    it?.volume.gain.setTargetAtTime(percent / 100, it.audio.currentTime, 0.03);
  }, [percent]);

  useEffect(
    () => () => {
      void desk.current?.audio.close();
      desk.current = null;
      songGate.current = "new";
    },
    [],
  );

  const toggle = useCallback(() => {
    const { song } = get();
    if (songGate.current === "new") song.start();
    const isOn = songGate.current !== "on";
    song.playbackRate.value = isOn ? 1 : 0;
    songGate.current = isOn ? "on" : "off";
    setIsPlaying(isOn);
  }, [get]);

  const ring = useCallback(() => {
    const { audio, bell, volume } = get();
    const source = new AudioBufferSourceNode(audio, { buffer: bell });
    source.connect(volume);
    source.start();
  }, [get]);

  const analyser = useCallback(() => desk.current?.analyser ?? null, []);
  return { isPlaying, toggle, ring, analyser };
}
