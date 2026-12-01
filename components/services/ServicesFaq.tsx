"use client";

import { useState } from "react";
import { servicesFaqs, servicesFaqSection } from "@/content/services-page";

/**
 * Services FAQ. Same mechanics as the home accordion: one open at a time,
 * height animated by a CSS grid-rows transition rather than JavaScript, so
 * reduced motion turns it off without any extra handling, and every answer
 * is present in the HTML whatever the open state — which is what makes the
 * FAQPage structured data on this route truthful.
 */
export function ServicesFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="svc-faq" aria-labelledby="services-faq-title">
      <div className="shell">
        <span className="divider mb-14" data-divider aria-hidden="true" />

        <div className="svc-faq-grid">
          <div data-reveal>
            <p className="eyebrow mb-6">{servicesFaqSection.eyebrow}</p>
            <h2 id="services-faq-title" data-glitch className="display h-section">
              {servicesFaqSection.title}
            </h2>
            <p className="lede mt-6">{servicesFaqSection.intro}</p>
          </div>

          <ul className="faq" data-reveal>
            {servicesFaqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.question} className={`faq-item${isOpen ? " is-open" : ""}`}>
                  <h3>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`svc-faq-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                    >
                      <span>{item.question}</span>
                      <span className="faq-sign" aria-hidden="true" />
                    </button>
                  </h3>
                  <div
                    id={`svc-faq-${i}`}
                    className="faq-panel"
                    role="region"
                    aria-label={item.question}
                  >
                    <div className="faq-panel-inner">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
