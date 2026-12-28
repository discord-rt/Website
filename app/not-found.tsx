import Link from "next/link";
import { Wordmark } from "@/components/logo";
import { DOCS_URL } from "@/lib/site";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="content" className="on-bright flex min-h-dvh flex-col bg-coral">
      <div className="wrap flex flex-1 flex-col py-6">
        <Link href="/" className="self-start rounded-sm">
          <Wordmark isPlain />
        </Link>
        <div className="my-auto py-16">
          <h1 className="type-wide text-[clamp(2.5rem,1.5rem+5vw,5.5rem)]">There is no page here</h1>
          <p className="mt-6 max-w-[34rem] text-lg">
            Go to <Link href="/" className="text-link">the start</Link>, or look in <a href={DOCS_URL} className="text-link">the docs</a>.
          </p>
        </div>
      </div>
    </main>
  );
}
