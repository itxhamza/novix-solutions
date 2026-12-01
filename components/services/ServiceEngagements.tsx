import Link from "next/link";
import { engagements, engagementSection } from "@/content/services-page";

/**
 * How you can work with us.
 *
 * Two models, not the three the brief suggested: hourly / time-and-material
 * is left out because nothing on the site has ever offered it. Both of these
 * are documented — milestone delivery in content/process.ts, and developers
 * working inside your team in content/about.ts.
 */
export function ServiceEngagements() {
  return (
    <section className="svc-engage band-panel" aria-labelledby="engagement-title">
      <div className="shell">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <p className="eyebrow mb-6 justify-center">{engagementSection.eyebrow}</p>
          <h2 id="engagement-title" data-glitch className="display h-chapter">
            {engagementSection.title}
          </h2>
          <p className="lede mt-6">{engagementSection.intro}</p>
        </div>

        <ul className="svc-engage-grid">
          {engagements.map((model) => (
            <li key={model.name} className="svc-engage-card" data-reveal>
              <h3 className="display text-2xl md:text-3xl">{model.name}</h3>
              <p className="mt-4 text-muted">{model.summary}</p>

              <p className="svc-engage-best">
                <span className="mono text-muted">Best for</span>
                <span className="mt-2 block">{model.bestFor}</span>
              </p>

              <ul className="svc-caps mt-7">
                {model.points.map((point) => (
                  <li key={point}>
                    <svg className="svc-tick" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 12.5l5 5L20 6.5" />
                    </svg>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <p className="svc-engage-foot mono" data-reveal>
          Not sure which fits?{" "}
          <Link href="/contact" className="text-accent" data-cursor="talk">
            Describe the project and we will tell you →
          </Link>
        </p>
      </div>
    </section>
  );
}
