import type { Metadata } from "next";
import { Blocks } from "@/components/sections/blocks";
import { Coverage } from "@/components/sections/coverage";
import { Hero } from "@/components/sections/hero";
import { KnowFirst } from "@/components/sections/know-first";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";
import { Start } from "@/components/sections/start";
import { Testing } from "@/components/sections/testing";
import { VoiceSection } from "@/components/sections/voice";
import { StructuredData } from "@/components/structured-data";

/** The one address of this page, whatever comes after a `?` in the link that somebody used. */
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <StructuredData />
      <SiteHeader />
      <main id="content">
        <Hero />
        <Blocks />
        <VoiceSection />
        <Testing />
        <Coverage />
        <KnowFirst />
        <Start />
      </main>
      <SiteFooter />
    </>
  );
}
