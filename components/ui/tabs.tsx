"use client";

import { Tabs as Radix } from "radix-ui";
import type { ReactNode } from "react";

export function Tabs({ names, children }: { names: string[]; children: ReactNode }) {
  return (
    <Radix.Root defaultValue={names[0]}>
      <Radix.List className="inline-flex rounded-lg bg-panel p-1">
        {names.map((it) => (
          <Radix.Trigger
            key={it}
            value={it}
            className="rounded-md px-4 py-2.5 font-bold text-soft hover:text-shell data-[state=active]:bg-shell data-[state=active]:text-aubergine sm:px-5"
          >
            {it}
          </Radix.Trigger>
        ))}
      </Radix.List>
      {children}
    </Radix.Root>
  );
}

export function TabPanel({ name, children }: { name: string; children: ReactNode }) {
  return (
    <Radix.Content value={name} className="mt-8 rounded-sm">
      {children}
    </Radix.Content>
  );
}
