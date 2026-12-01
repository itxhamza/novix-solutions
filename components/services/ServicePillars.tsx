import Link from "next/link";
import Image from "next/image";
import { servicePillars } from "@/content/services-page";
import { getProject } from "@/lib/content/projects";

/**
 * The six capability sections, alternating side to side.
 *
 * Each one is built from content/services-page.ts, and every part of it is
 * optional: a pillar with no outcomes, no stack or no shippable projects
 * simply renders without those blocks rather than showing an empty heading.
 * Projects are resolved through getProject, so a slug that stops existing
 * disappears instead of linking to a 404, and only ones with a case study
 * become links.
 */
export function ServicePillars() {
  return (
    <div id="capabilities">
      {servicePillars.map((pillar, i) => {
        const projects = pillar.projects
          .map((slug) => getProject(slug))
          .filter((p): p is NonNullable<typeof p> => Boolean(p));
        const lead = projects[0];
        const reversed = i % 2 === 1;

        return (
          <section
            key={pillar.id}
            id={pillar.id}
            className={`svc-pillar${reversed ? " is-reversed" : ""}${i % 2 === 1 ? " band-panel" : ""}`}
            aria-labelledby={`${pillar.id}-title`}
          >
            <div className="shell">
              <span className="divider mb-14" data-divider aria-hidden="true" />

              <div className="svc-pillar-grid">
                <div className="svc-pillar-copy" data-reveal>
                  <p className="mono svc-pillar-num">
                    {String(i + 1).padStart(2, "0")} / {String(servicePillars.length).padStart(2, "0")}
                  </p>
                  <h2 id={`${pillar.id}-title`} data-glitch className="display h-panel mt-5">
                    {pillar.title}
                  </h2>
                  <p className="lede mt-6">{pillar.lede}</p>

                  <h3 className="mono mt-10 text-muted">What it covers</h3>
                  <ul className="svc-caps mt-5">
                    {pillar.capabilities.map((c) => (
                      <li key={c}>
                        <svg className="svc-tick" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M4 12.5l5 5L20 6.5" />
                        </svg>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href={pillar.cta.href} className="btn btn-ghost mt-10" data-cursor="talk">
                    {pillar.cta.label} <span aria-hidden="true">→</span>
                  </Link>
                </div>

                <div className="svc-pillar-aside" data-reveal>
                  {/* The shot is a real screenshot from a real project, or
                      nothing at all — there is no stand-in illustration. */}
                  {lead ? (
                    <figure className="svc-shot tilt" data-tilt>
                      <span className="svc-shot-inner tilt-inner" data-tilt-inner>
                        <Image
                          src={lead.thumbnail.src}
                          alt={lead.thumbnail.alt}
                          width={lead.thumbnail.width}
                          height={lead.thumbnail.height}
                          sizes="(min-width: 1024px) 44vw, 92vw"
                          className="tilt-pop"
                        />
                        <span className="tilt-glare" data-tilt-glare aria-hidden="true" />
                      </span>
                      <figcaption className="mono mt-4 text-muted">
                        {lead.title} — {lead.platforms.join(" & ")}
                      </figcaption>
                    </figure>
                  ) : null}

                  {pillar.outcomes.length > 0 ? (
                    <div className="svc-outcomes">
                      <h3 className="mono text-muted">What that gets you</h3>
                      <ul className="mt-4">
                        {pillar.outcomes.map((o) => (
                          <li key={o}>{o}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {pillar.stack.length > 0 ? (
                    <div className="svc-stack">
                      <h3 className="mono text-muted">Built with</h3>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {pillar.stack.map((s) => (
                          <li key={s} className="chip">
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {projects.length > 0 ? (
                    <div className="svc-related">
                      <h3 className="mono text-muted">Related work</h3>
                      <ul className="mt-4 flex flex-wrap gap-3">
                        {projects.map((p) =>
                          p.hasCaseStudy ? (
                            <li key={p.slug}>
                              <Link href={`/work/${p.slug}`} className="btn btn-ghost btn-sm">
                                {p.title} <span aria-hidden="true">→</span>
                              </Link>
                            </li>
                          ) : (
                            <li key={p.slug} className="chip">
                              {p.title}
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
