import Link from "next/link";
import { servicesHero, servicePillars } from "@/content/services-page";
import { site } from "@/content/site";

/**
 * Services hero.
 *
 * The right-hand side is the capability index rather than an illustration:
 * it tells the reader what is on the page, doubles as navigation, and is
 * made of the same content as the sections below, so it can never drift out
 * of step with them the way a drawn graphic would.
 *
 * The animated backdrop is the site-wide dot field already behind every
 * page — nothing extra is loaded for this one.
 */
export function ServicesHero() {
  return (
    <section className="svc-hero" aria-labelledby="services-title">
      <div className="shell svc-hero-grid">
        <div className="svc-hero-copy">
          <p className="eyebrow mb-6" data-reveal>
            {servicesHero.eyebrow}
          </p>
          <h1 id="services-title" className="display h-hero" data-reveal>
            {servicesHero.headline}
          </h1>
          <p className="lede mt-7 max-w-xl" data-reveal>
            {servicesHero.lede}
          </p>

          <div className="mt-9 flex flex-wrap gap-3" data-reveal>
            <Link href="/contact" className="btn btn-primary" data-cursor="talk">
              {servicesHero.primaryCta}
            </Link>
            <a href="#capabilities" className="btn btn-ghost">
              {servicesHero.secondaryCta} <span aria-hidden="true">↓</span>
            </a>
          </div>

          <p className="mono mt-9 text-muted" data-reveal>
            <a href={site.contact.emailHref} className="transition-colors hover:text-accent">
              {site.contact.email}
            </a>
          </p>
        </div>

        {/* Not decoration: the same six pillars rendered below. */}
        <ol className="svc-index" data-reveal aria-label="What is on this page">
          {servicePillars.map((pillar, i) => (
            <li key={pillar.id}>
              <a href={`#${pillar.id}`} className="svc-index-row">
                <span className="mono svc-index-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="svc-index-name">{pillar.nav}</span>
                <span className="svc-index-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
