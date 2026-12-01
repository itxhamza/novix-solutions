import Link from "next/link";
import { sectors, sectorsSection } from "@/content/services-page";
import { getProject } from "@/lib/content/projects";

/**
 * Where we have shipped — a bento grid, each cell backed by real projects.
 *
 * This stands in for the "industries we serve" section the brief asked for.
 * A sector is only listed when projects in content/projects support it, and
 * a cell whose projects all disappear drops out with them, so the page can
 * never claim a market on the strength of nothing.
 */
export function ServiceSectors() {
  const cells = sectors
    .map((sector) => ({
      ...sector,
      resolved: sector.projects
        .map((slug) => getProject(slug))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    }))
    .filter((sector) => sector.resolved.length > 0);

  if (cells.length === 0) return null;

  return (
    <section className="svc-sectors band-panel" aria-labelledby="sectors-title">
      <div className="shell">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <p className="eyebrow mb-6 justify-center">{sectorsSection.eyebrow}</p>
          <h2 id="sectors-title" data-glitch className="display h-chapter">
            {sectorsSection.title}
          </h2>
          <p className="lede mt-6">{sectorsSection.intro}</p>
        </div>

        <ul className="svc-sector-grid">
          {cells.map((sector, i) => (
            <li
              key={sector.name}
              className={`svc-sector${i === 0 ? " is-wide" : ""}`}
              data-reveal
            >
              <h3 className="display text-2xl md:text-3xl">{sector.name}</h3>
              <p className="mt-4 text-muted">{sector.body}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {sector.resolved.map((p) =>
                  p.hasCaseStudy ? (
                    <li key={p.slug}>
                      <Link href={`/work/${p.slug}`} className="chip chip-link">
                        {p.title}
                      </Link>
                    </li>
                  ) : (
                    <li key={p.slug} className="chip">
                      {p.title}
                    </li>
                  ),
                )}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
