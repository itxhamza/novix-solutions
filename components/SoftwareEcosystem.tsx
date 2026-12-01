"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { processSteps } from "@/content/process";
import { site } from "@/content/site";

/**
 * The hero figure: the three layers we build — product, engineering,
 * infrastructure — as one isometric stack.
 *
 * The illustration is a supplied asset (public/hero/ecosystem.webp) rather
 * than drawn in code. It carries real transparency, so it sits on either
 * theme without a plate of its own. The one thing to know is that its
 * labels are baked into the raster: they cannot be re-themed, translated or
 * selected, which is why the step names and the count below it stay as
 * real text rather than being part of the picture.
 *
 * The four delivery steps are states of that one composition rather than
 * separate graphics: each lights the layer it belongs to, and the last
 * lights the whole stack. Step copy is content/process.ts verbatim, so this
 * and the How We Work timeline can never tell different stories.
 *
 * Modes:
 *   auto        cycles the steps, pausing on hover, focus or off screen.
 *   controlled  the parent owns `active`; the process section drives it
 *               from scroll position.
 */

const STATE_MS = 4600;

const STEP_LABELS = ["Scope", "Milestones", "Updates", "Support"] as const;

/**
 * Where each plate sits in the illustration, as a fraction of its height.
 * Measured off the asset — if the art is ever replaced these move with it.
 */
const LAYER_BANDS = [
  { top: "30%", height: "16%" }, // product
  { top: "51%", height: "15%" }, // engineering
  { top: "69%", height: "17%" }, // infrastructure
] as const;

/** 01 scope lights nothing — the system is not built yet. 04 lights it all. */
const LIT_BY_STEP: ReadonlyArray<ReadonlyArray<number>> = [[], [0], [1], [0, 1, 2]];

export function SoftwareEcosystem({
  size = "hero",
  mode = "auto",
  active: controlled = null,
  className,
}: {
  size?: "hero" | "panel";
  mode?: "auto" | "controlled";
  active?: number | null;
  className?: string;
}) {
  const [autoState, setAutoState] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [onScreen, setOnScreen] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  const isControlled = mode === "controlled";
  const state = isControlled ? (controlled ?? 0) : (picked ?? autoState);
  const lit = LIT_BY_STEP[state] ?? [];

  useEffect(() => {
    if (isControlled || picked !== null || !onScreen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setAutoState((i) => (i + 1) % 4), STATE_MS);
    return () => window.clearInterval(id);
  }, [isControlled, picked, onScreen]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Cursor-responsive perspective, held to five degrees. */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        el.style.setProperty("--lean-x", `${Math.max(-1, Math.min(1, dx)) * 5}deg`);
        el.style.setProperty("--lean-y", `${Math.max(-1, Math.min(1, dy)) * -4}deg`);
      });
    };
    const onLeave = () => {
      el.style.setProperty("--lean-x", "0deg");
      el.style.setProperty("--lean-y", "0deg");
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const onKey = useCallback((e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : 3)) % 4;
    root.current?.querySelector<HTMLButtonElement>(`[data-step="${next}"]`)?.focus();
  }, []);

  const { graphic } = site.hero;

  return (
    <div ref={root} className={`eco eco-${size}${className ? ` ${className}` : ""}`} data-state={state}>
      <div className="eco-figure">
        <Image
          src="/hero/ecosystem.webp"
          alt={graphic.alt}
          width={1536}
          height={1024}
          sizes="(min-width: 1024px) 46vw, 92vw"
          priority
          className="eco-art"
        />
        {/* Each step lights its layer. Decorative — the step names are real
            text in the list below, so nothing here carries meaning alone. */}
        <span className="eco-glows" aria-hidden="true">
          {LAYER_BANDS.map((band, i) => (
            <span
              key={band.top}
              className={`eco-glow${lit.includes(i) ? " is-lit" : ""}`}
              style={{ top: band.top, height: band.height }}
            />
          ))}
        </span>
      </div>

      <ol className="eco-steps">
        {processSteps.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              data-step={i}
              className={`eco-step${state === i ? " is-on" : ""}${state > i ? " is-done" : ""}`}
              aria-current={state === i ? "step" : undefined}
              onPointerEnter={() => setPicked(i)}
              onPointerLeave={() => setPicked(null)}
              onFocus={() => setPicked(i)}
              onBlur={() => setPicked(null)}
              onClick={() => setPicked(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className="eco-dot" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path className="eco-tick" d="M4 8.4l2.8 2.8L12 5.6" />
                  <circle className="eco-dot-in" cx="8" cy="8" r="1.8" />
                </svg>
              </span>
              <span className="eco-step-label">
                <span className="mono eco-step-num">{String(i + 1).padStart(2, "0")}</span>{" "}
                {STEP_LABELS[i]}
              </span>
              <span className="sr-only">
                — {s.title}. {s.body}
              </span>
            </button>
          </li>
        ))}
      </ol>

      <p className="eco-count mono">
        <span className="eco-count-value">{graphic.count}</span>
        <span>{graphic.caption}</span>
      </p>
    </div>
  );
}
