"use client";

import { useEffect, useState } from "react";
import { SoftwareEcosystem } from "./SoftwareEcosystem";

/**
 * The ecosystem figure under the "No surprises. Four steps." heading,
 * driven by whichever timeline step is currently in view.
 *
 * The steps are server-rendered by Process.tsx, so this observes them in the
 * DOM rather than owning them — the timeline stays the source of truth and
 * there is no second copy of the content to drift.
 *
 * The left column is already sticky at lg and up (see Process.tsx), so the
 * figure holds still while the steps scroll past it. Below that breakpoint
 * nothing is sticky and the figure simply sits above the timeline, which is
 * the right reading order on a phone.
 *
 * If the observer never fires — no IntersectionObserver, or the steps are
 * not in the DOM — `active` stays on the first stage rather than null, so
 * the figure is never blank.
 */
export function ProcessEcosystem() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const steps = Array.from(
      document.querySelectorAll<HTMLElement>("[data-process] [data-step]"),
    );
    if (steps.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        // The step nearest the middle of the viewport wins, so passing
        // between two never leaves the figure flickering between them.
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!best) return;
        const i = steps.indexOf(best.target as HTMLElement);
        if (i >= 0) setActive(i);
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: [0.1, 0.5, 1] },
    );

    steps.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <div className="process-eco" data-reveal>
      <SoftwareEcosystem size="panel" mode="controlled" active={active} />
    </div>
  );
}
