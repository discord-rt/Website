/** Shakes the rattle of a `Mark`. The tip moves the most, as on a snake. */
export function shake(mark: SVGSVGElement | null) {
  if (!mark || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  mark.querySelectorAll<SVGGElement>("[data-segment]").forEach((segment, index) => {
    const reach = 7 + index * 11;
    const frames = Array.from({ length: 15 }, (_, step) => {
      const strength = Math.sin((step / 14) * Math.PI) * (step % 2 ? 1 : -1);
      return { transform: `translateX(${strength * reach}px) rotate(${strength * -(3 + index * 2)}deg)` };
    });
    segment.getAnimations().forEach((it) => it.cancel());
    segment.animate(frames, { duration: 620, delay: index * 18, easing: "linear" });
  });
}
