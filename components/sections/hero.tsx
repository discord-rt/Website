import { HeroStage } from "@/components/playground/hero-stage";
import { snippet } from "@/lib/highlight";

export async function Hero() {
  const [ping, roll, cookie, vote] = await Promise.all(["ping", "roll", "cookie", "vote"].map(snippet));
  return (
    <div className="on-bright relative">
      {/* The coral ends behind the playground, which stands on the edge. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 bottom-40 -z-10 bg-coral lg:bottom-56" />
      <HeroStage code={{ ping, roll, cookie, vote }} />
    </div>
  );
}
