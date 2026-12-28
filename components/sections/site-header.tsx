import Link from "next/link";
import { GitHubMark } from "@/components/github-mark";
import { Wordmark } from "@/components/logo";
import { DOCS_URL, REPOSITORY } from "@/lib/site";

const link = "rounded-md px-3 py-2 font-semibold hover:bg-aubergine hover:text-shell";

export function SiteHeader() {
  return (
    <header className="on-bright bg-coral">
      <div className="wrap flex h-20 items-center gap-1">
      <Link href="/" className="mr-auto rounded-sm">
        <Wordmark isPlain className="text-[1.25rem] sm:text-[1.5rem]" />
      </Link>
      <nav aria-label="Main" className="-mr-3 flex items-center">
        <a href={DOCS_URL} className={link}>Docs</a>
        <a href={`${DOCS_URL}/reference`} className={`${link} hidden sm:block`}>API reference</a>
        <a href={REPOSITORY} className={`${link} flex items-center gap-2`}>
          <GitHubMark className="size-5" />
          <span className="max-sm:sr-only">GitHub</span>
        </a>
      </nav>
      </div>
    </header>
  );
}
