import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const looks = {
  solid: "bg-aubergine text-shell hover:bg-code",
  outline: "ring-2 ring-inset ring-current hover:bg-aubergine hover:text-shell hover:ring-aubergine",
};

/** A link that is the main thing to do in its place. */
export function ButtonLink({ look = "solid", className, ...props }: ComponentProps<"a"> & { look?: keyof typeof looks }) {
  return (
    <a
      className={cn("inline-flex h-13 items-center rounded-lg px-6 text-[1.0625rem] font-bold transition-colors", looks[look], className)}
      {...props}
    />
  );
}
