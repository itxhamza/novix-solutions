import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageShell } from "@/components/PageShell";
import { Process } from "@/components/Process";
import { FinalCta } from "@/components/FinalCta";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServicePillars } from "@/components/services/ServicePillars";
import { ServiceSectors } from "@/components/services/ServiceSectors";
import { ServiceReasons } from "@/components/services/ServiceReasons";
import { ServiceEngagements } from "@/components/services/ServiceEngagements";
import { ServicesFaq } from "@/components/services/ServicesFaq";
import { servicePillars, servicesFaqs, servicesOverview } from "@/content/services-page";
import { site } from "@/content/site";

const title = "Services — mobile apps, web platforms, AI features and app rescue";
const description =
  "Novix Solutions builds iOS, Android and web apps end to end in React Native, Node.js and TypeScript, adds AI features to existing products, and takes over half-finished apps. Scope agreed in writing, milestone-based payment.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/services" });

const url = `${site.url}/services`;

/**
 * Structured data for the route.
 *
 * Each pillar becomes a Service whose provider points at the Organization
 * declared once in app/layout.tsx, rather than restating the studio here.
 * The FAQPage is safe to emit because every answer is in the HTML whatever
 * the accordion is doing — Google penalises FAQ markup for answers a reader
 * cannot actually see.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      url,
      name: title,
      description,
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#organization` },
    },
    ...servicePillars.map((pillar) => ({
      "@type": "Service",
      "@id": `${url}#${pillar.id}`,
      name: pillar.title,
      description: pillar.lede,
      serviceType: pillar.nav,
      provider: { "@id": `${site.url}/#organization` },
      url: `${url}#${pillar.id}`,
    })),
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: servicesFaqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumbs`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Services", item: url },
      ],
    },
  ],
};

export default function ServicesPage() {
  return (
    <PageShell>
      <ServicesHero />

      {/* The studio in two paragraphs, before the detail starts. */}
      <section className="svc-overview" aria-labelledby="overview-title">
        <div className="shell">
          <span className="divider mb-14" data-divider aria-hidden="true" />
          <div className="svc-overview-grid" data-reveal>
            <div>
              <p className="eyebrow mb-6">{servicesOverview.eyebrow}</p>
              <h2 id="overview-title" data-glitch className="display h-section">
                {servicesOverview.title}
              </h2>
            </div>
            <div className="svc-overview-body">
              <p className="lede">{servicesOverview.intro}</p>
              {servicesOverview.body.map((para) => (
                <p key={para} className="mt-5 text-muted">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ServicePillars />
      <ServiceSectors />
      {/* The four documented steps, reused rather than restated. */}
      <Process />
      <ServiceReasons />
      <ServiceEngagements />
      <ServicesFaq />
      <FinalCta />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </PageShell>
  );
}
