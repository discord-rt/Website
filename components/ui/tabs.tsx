"use client";

import { Tabs as Radix } from "radix-ui";
import type { ReactNode } from "react";

export function Tabs({ names, children }: { names: string[]; children: ReactNode }) {
  return (
    <Radix.Root defaultValue={names[0]}>
      <Radix.List className="inline-flex max-w-full overflow-x-auto rounded-lg bg-panel p-1">
        {names.map((it) => (
          <Radix.Trigger
            key={it}
            value={it}
            className="whitespace-nowrap rounded-md px-2.5 py-2.5 text-[0.9375rem] font-bold sm:text-[1.0625rem] text-soft hover:text-shell data-[state=active]:bg-shell data-[state=active]:text-aubergine sm:px-5"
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
