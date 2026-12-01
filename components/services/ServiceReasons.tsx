import { reasons, reasonsSection, techGroups } from "@/content/services-page";

/**
 * Why Novix, and the stack, as one band.
 *
 * The two belong together: each reason is a term of business, and the stack
 * is the other half of the same answer — what you are committing to and what
 * your next developer will inherit. Every name shown is validated against
 * content/tech.ts at import time.
 */
export function ServiceReasons() {
  return (
    <section className="svc-reasons" aria-labelledby="reasons-title">
      <div className="shell">
        <span className="divider mb-14" data-divider aria-hidden="true" />

        <div className="svc-reasons-head" data-reveal>
          <div className="max-w-2xl">
            <p className="eyebrow mb-6">{reasonsSection.eyebrow}</p>
            <h2 id="reasons-title" data-glitch className="display h-section">
              {reasonsSection.title}
            </h2>
          </div>
          <p className="lede max-w-sm md:ml-auto md:text-right">{reasonsSection.intro}</p>
        </div>

        <ul className="svc-reason-grid">
          {reasons.map((reason, i) => (
            <li key={reason.title} className="svc-reason" data-reveal>
              <span className="mono svc-reason-num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="display mt-4 text-xl md:text-2xl">{reason.title}</h3>
              <p className="mt-3 text-muted">{reason.body}</p>
            </li>
          ))}
        </ul>

        <div className="svc-tech" data-reveal>
          <h3 className="mono text-muted">The stack we build on</h3>
          <dl className="svc-tech-grid mt-6">
            {techGroups.map((group) => (
              <div key={group.label} className="svc-tech-group">
                <dt className="mono text-accent">{group.label}</dt>
                <dd>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
