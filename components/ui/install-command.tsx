"use client";

import { CommandBlock } from "@/components/ui/command-block";
import { REPOSITORY } from "@/lib/site";
import { useNewestTag } from "@/lib/use-newest-tag";

/** Gets the newest release of the library, then runs its `script`. */
export function InstallCommand({ script }: { script: string }) {
  const tag = useNewestTag();
  return <CommandBlock>{`git clone --depth 1 --branch ${tag} ${REPOSITORY}.git\n${script}`}</CommandBlock>;
}
