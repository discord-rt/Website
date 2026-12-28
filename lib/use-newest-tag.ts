"use client";

import { useSyncExternalStore } from "react";
import { NEWEST_RELEASE, TAG } from "./site";

let tag = TAG;
let isAsked = false;
const listeners = new Set<() => void>();

async function ask() {
  try {
    const response = await fetch(NEWEST_RELEASE);
    if (!response.ok) return;
    const { tag_name: name } = await response.json();
    // People paste this into a terminal, so nothing but a version gets through.
    if (typeof name !== "string" || !/^v\d+\.\d+\.\d+$/.test(name)) return;
    tag = name;
    listeners.forEach((it) => it());
  } catch {
    // Without an answer from GitHub, the page keeps the tag that it was built with.
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!isAsked) {
    isAsked = true;
    void ask();
  }
  return () => void listeners.delete(listener);
}

/** The tag of the library's newest release. It is `TAG` until GitHub answers, and the page asks only once. */
export const useNewestTag = () => useSyncExternalStore(subscribe, () => tag, () => TAG);
