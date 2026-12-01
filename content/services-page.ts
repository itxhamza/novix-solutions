/**
 * Content for the long-form /services page.
 *
 * SOURCING RULE — every claim below traces to something the site already
 * states. Where the brief asked for a capability nothing supports, it is left
 * out rather than written as marketing copy:
 *
 *   omitted: Flutter, native Swift/Kotlin, UI/UX research and design systems,
 *   a QA/testing practice, Cloud & DevOps (CI/CD, migration, monitoring),
 *   CRM and e-commerce products, nine named industries, hourly billing, and
 *   any figure for cost, timeline or results.
 *
 * Sources used: content/services.ts (the three services and milestone
 * pricing), content/tech.ts (the ten technologies), content/process.ts (the
 * four steps), content/faq.ts (ownership, stack, takeover), content/about.ts
 * (studio description, developers inside your team) and the five projects in
 * content/projects.
 *
 * Add a capability here only once it is true, and it appears on the page
 * automatically — the sections hide whatever is empty.
 */
import { parseOrThrow, sectionSchema } from "@/lib/content/schema";
import { tech } from "@/content/tech";
import { z } from "zod";

/* -------------------------------------------------------------------------- */
/* Hero                                                                       */
/* -------------------------------------------------------------------------- */

export const servicesHero = parseOrThrow(
  z.object({
    eyebrow: z.string().min(1),
    headline: z.string().min(1),
    lede: z.string().min(1),
    primaryCta: z.string().min(1),
    secondaryCta: z.string().min(1),
  }),
  {
    eyebrow: "Services",
    // The brief's headline, trimmed of the growth claim we cannot evidence.
    headline: "Engineering that ships, and keeps shipping.",
    lede: "Mobile and web apps built end to end — design through store listing — plus the AI features on top and the rescue work when another team has left it half-finished. One team, a written scope, and payment only once you have seen it working.",
    primaryCta: "Start your project",
    secondaryCta: "Explore our services",
  },
  "content/services-page.ts → servicesHero",
);

export const servicesOverview = parseOrThrow(
  z.object({
    ...sectionSchema.shape,
    body: z.array(z.string().min(1)).min(1),
  }),
  {
    eyebrow: "End to end",
    title: "One team from first screen to store listing.",
    intro: "Most of what goes wrong on a software project happens in the gaps between vendors. We do not have those gaps.",
    body: [
      "Novix Solutions is a software studio. We build mobile and web apps for growing businesses, and we take over apps that other teams left unfinished.",
      "The same people handle the app, the backend and the release, so there is nobody to hand the blame to and nothing waiting on a third party. Scope is agreed in writing before any code, and the code lives in your repository from day one.",
    ],
  },
  "content/services-page.ts → servicesOverview",
);

/* -------------------------------------------------------------------------- */
/* Capabilities                                                               */
/* -------------------------------------------------------------------------- */

const pillarSchema = z.object({
  id: z.string().min(1),
  /** Short label for the jump navigation. */
  nav: z.string().min(1),
  title: z.string().min(1),
  lede: z.string().min(1),
  /** What the work actually covers. Nothing aspirational. */
  capabilities: z.array(z.string().min(1)).min(1),
  /** Why it matters commercially — phrased as fact, never as a figure. */
  outcomes: z.array(z.string().min(1)),
  /** Names must exist in content/tech.ts. */
  stack: z.array(z.string().min(1)),
  /** Project slugs; the page drops any that do not resolve. */
  projects: z.array(z.string().min(1)),
  cta: z.object({ label: z.string().min(1), href: z.string().min(1) }),
});

export type ServicePillar = z.infer<typeof pillarSchema>;

export const servicePillars = parseOrThrow(
  z.array(pillarSchema).min(1),
  [
    {
      id: "mobile",
      nav: "Mobile apps",
      title: "Mobile apps for iOS and Android",
      lede: "One React Native codebase for both stores, with the backend and the release handled by the same team that wrote the app.",
      capabilities: [
        "iOS and Android from a single React Native codebase",
        "The backend and data model behind the app",
        "In-app and subscription payments through Stripe",
        "Submission to the App Store and Google Play",
        "Releases, store updates and the next round of features",
      ],
      outcomes: [
        "Two platforms maintained as one codebase, not two teams",
        "Nothing waiting on a second vendor to finish their part",
      ],
      stack: ["React Native", "TypeScript", "Node.js", "Stripe", "Apple App Store", "Google Play"],
      projects: ["blackjack-wiz", "bizly", "easy-hvac"],
      cta: { label: "Talk about an app", href: "/contact" },
    },
    {
      id: "web",
      nav: "Web platforms",
      title: "Web apps and platforms",
      lede: "The dashboards, workspaces and customer-facing products that sit alongside an app — or stand on their own.",
      capabilities: [
        "Web applications and internal dashboards",
        "Accounts, roles and permissions",
        "A data model built to be reported on later",
        "Hosting and deployment on AWS or Firebase",
      ],
      outcomes: [
        "The web product and the mobile app share one backend",
        "Built on a stack your next developer will recognise",
      ],
      stack: ["TypeScript", "Node.js", "PostgreSQL", "MongoDB", "AWS", "Firebase"],
      projects: ["bynaus-ai", "runout"],
      cta: { label: "Talk about a platform", href: "/contact" },
    },
    {
      id: "backend",
      nav: "Backend & APIs",
      title: "Backend, APIs and integrations",
      lede: "The part nobody sees until it breaks: the services, data and third-party connections your product runs on.",
      capabilities: [
        "APIs for your own apps and for the people integrating with you",
        "Relational or document data models, depending on the shape of the problem",
        "Third-party integrations, including payments and authentication",
        "Environments and deployment on AWS or Firebase",
      ],
      outcomes: [
        "One backend serving every client you add later",
        "Code in your repository from day one, so nothing is held hostage",
      ],
      stack: ["Node.js", "TypeScript", "PostgreSQL", "MongoDB", "AWS", "Firebase", "Stripe"],
      projects: ["bynaus-ai"],
      cta: { label: "Talk about your backend", href: "/contact" },
    },
    {
      id: "ai",
      nav: "AI features",
      title: "AI features in your product",
      lede: "We add the AI parts to a product you already have: agents, training that adapts to the person using it, and the backend behind both.",
      capabilities: [
        "AI agents built into an existing product",
        "Experiences that adapt to the individual user",
        "Model integration, and the services around it",
        "Answers that cite the source they came from",
      ],
      outcomes: [
        "AI added to the product you have, not a separate thing to maintain",
        "Built by the team that already owns your backend",
      ],
      stack: ["Node.js", "TypeScript", "PostgreSQL", "AWS"],
      projects: ["runout", "bynaus-ai"],
      cta: { label: "Talk about AI", href: "/contact" },
    },
    {
      id: "rescue",
      nav: "App rescue",
      title: "App rescue and takeover",
      lede: "Buggy or half-finished, and the team that built it has gone quiet. We take it over, find out what is actually there, and finish it.",
      capabilities: [
        "An audit of the existing code, and a straight answer on what is worth keeping",
        "Stabilising what is already live before anything new is added",
        "Finishing the work against a written scope",
        "Handing it back clean, in a state your next developer can pick up",
      ],
      outcomes: [
        "A date and a number attached to a project that had neither",
        "The code cleaned up rather than rewritten for the sake of it",
      ],
      stack: ["React Native", "Node.js", "TypeScript"],
      projects: [],
      cta: { label: "Send us what exists", href: "/contact" },
    },
    {
      id: "support",
      nav: "Launch & support",
      title: "Launch, and what happens after it",
      lede: "Release is the middle of the project, not the end of it. We stay on afterwards.",
      capabilities: [
        "App Store and Google Play submission, including review",
        "Fixes and store updates after release",
        "The next round of features, on the same milestone terms",
        "Short progress updates every few days, and a live demo every two weeks",
      ],
      outcomes: [
        "Someone still answering once the app is live",
        "No renegotiation needed to ship the next version",
      ],
      stack: ["Apple App Store", "Google Play"],
      projects: [],
      cta: { label: "Ask about support", href: "/contact" },
    },
  ],
  "content/services-page.ts → servicePillars",
);

/* -------------------------------------------------------------------------- */
/* Where we have worked                                                       */
/* -------------------------------------------------------------------------- */

/**
 * Deliberately "where we have shipped", not "industries we serve" — each one
 * is backed by projects in content/projects, so none of it is a claim to a
 * sector we have never touched.
 */
export const sectorsSection = parseOrThrow(sectionSchema, {
  eyebrow: "Where we have shipped",
  title: "The problems we have already solved.",
  intro: "Every one of these is a product we built, not a market we would like to be in.",
}, "content/services-page.ts → sectorsSection");

const sectorSchema = z.object({
  name: z.string().min(1),
  body: z.string().min(1),
  projects: z.array(z.string().min(1)).min(1),
});

export const sectors = parseOrThrow(
  z.array(sectorSchema).min(1),
  [
    {
      name: "Field service and contracting",
      body: "Work that starts in the field and has to survive the trip back to the office: jobs, timesheets, change orders and the paperwork attached to each one.",
      projects: ["bynaus-ai", "easy-hvac"],
    },
    {
      name: "Training and skill apps",
      body: "Consumer apps that teach something measurable, where the product has to explain its reasoning rather than just mark an answer wrong.",
      projects: ["runout", "blackjack-wiz"],
    },
    {
      name: "Marketplaces and networks",
      body: "Two-sided products where the hard part is matching the right people and keeping both sides coming back.",
      projects: ["bizly"],
    },
  ],
  "content/services-page.ts → sectors",
);

/* -------------------------------------------------------------------------- */
/* Why us, engagement, FAQ                                                    */
/* -------------------------------------------------------------------------- */

export const reasonsSection = parseOrThrow(sectionSchema, {
  eyebrow: "Why Novix",
  title: "What is different in practice.",
  intro: "Not promises — the things that are written into how every project runs.",
}, "content/services-page.ts → reasonsSection");

const reasonSchema = z.object({
  title: z.string().min(1),
  body: z.string().min(1),
});

export const reasons = parseOrThrow(
  z.array(reasonSchema).min(1),
  [
    {
      title: "You own the code from day one",
      body: "It lives in your repository from the first commit, so you are never waiting on us to hand anything over.",
    },
    {
      title: "Scope agreed in writing first",
      body: "Before any code: what we build, what we do not, and what it costs. Changes are priced the same way.",
    },
    {
      title: "You pay after you see it working",
      body: "Work is split into milestones. Each one is demonstrated before it is invoiced, not after.",
    },
    {
      title: "Updates every few days",
      body: "Short written progress updates, and a live demo every two weeks. You never have to ask where things stand.",
    },
    {
      title: "One team across the whole product",
      body: "App, backend and release handled by the same people, so nothing falls between vendors.",
    },
    {
      title: "We finish what others left",
      body: "Taking over half-built apps is a large part of the work, not an exception we make reluctantly.",
    },
  ],
  "content/services-page.ts → reasons",
);

export const engagementSection = parseOrThrow(sectionSchema, {
  eyebrow: "Engagement",
  title: "Two ways to work with us.",
  intro: "Both are milestone-based. Which fits depends on whether you need a product delivered or capacity added.",
}, "content/services-page.ts → engagementSection");

const engagementSchema = z.object({
  name: z.string().min(1),
  summary: z.string().min(1),
  bestFor: z.string().min(1),
  points: z.array(z.string().min(1)).min(1),
});

export const engagements = parseOrThrow(
  z.array(engagementSchema).min(1),
  [
    {
      name: "Delivered project",
      summary: "We take the product, or a defined part of it, and deliver it against a written scope.",
      bestFor: "A new app, a rescue, or a release with a clear finish line.",
      points: [
        "Written scope before any code",
        "Split into milestones, each demonstrated before invoice",
        "One team across app, backend and release",
        "Support continues after launch on the same terms",
      ],
    },
    {
      name: "Developers inside your team",
      summary: "Senior React Native and Node.js developers working inside your team, your repository and your process.",
      bestFor: "An existing team that needs capacity rather than a vendor.",
      points: [
        "Your tools, your standups, your board",
        "Senior developers only",
        "Scales up and back down as the roadmap changes",
        "Same written terms as a delivered project",
      ],
    },
  ],
  "content/services-page.ts → engagements",
);

export const servicesFaqSection = parseOrThrow(sectionSchema, {
  eyebrow: "FAQ",
  title: "Before you get in touch.",
  intro: "If yours is not here, send it over and we will answer it directly.",
}, "content/services-page.ts → servicesFaqSection");

/**
 * Cost and timeline questions are answered with how they are decided, not
 * with a figure or a range — the site has never published either.
 */
export const servicesFaqs = parseOrThrow(
  z.array(z.object({ question: z.string().min(1), answer: z.string().min(1) })).min(1),
  [
    {
      question: "What does Novix Solutions actually do?",
      answer:
        "We build mobile and web apps end to end — the app, the backend and the release — add AI features to products that already exist, and take over apps another team left unfinished. We stay on after launch for fixes, store updates and the next round of features.",
    },
    {
      question: "What does a project cost?",
      answer:
        "There is no price list, because the number depends on scope. Send a few lines about the project and you get a written scope back: what we build, what we do not, and what it costs. That number is agreed before any code is written, and changes to it are priced the same way.",
    },
    {
      question: "How long does it take?",
      answer:
        "That is answered in the same written scope, against milestones rather than a single launch date. Each milestone is something you can open and use, so progress is visible well before the end.",
    },
    {
      question: "Do you work with startups as well as established businesses?",
      answer:
        "Both. Some clients are building their first app, others have a product in the stores already and need it extended, rescued or staffed. The terms are the same either way.",
    },
    {
      question: "Can you improve or finish an app someone else built?",
      answer:
        "Yes, and it is a large part of what we do. We audit the existing code, tell you honestly what is worth keeping, stabilise what is live, and then finish it against a written scope.",
    },
    {
      question: "What happens after launch?",
      answer:
        "We stay on. Fixes, store updates and the next round of features run on the same milestone terms as the original build, so nothing has to be renegotiated to ship a new version.",
    },
    {
      question: "How will I know what is happening?",
      answer:
        "Short written updates every few days and a live demo every two weeks. You should never have to ask where the project stands.",
    },
    {
      question: "What stack do you build on?",
      answer:
        "React Native for iOS and Android, Node.js and TypeScript on the backend, PostgreSQL or MongoDB for data, AWS or Firebase to run it, and Stripe for payments.",
    },
    {
      question: "How do we start?",
      answer:
        "Send a few lines about what you are building or what has gone wrong. We reply within one business day, and come back with a written scope.",
    },
  ],
  "content/services-page.ts → servicesFaqs",
);

/* -------------------------------------------------------------------------- */
/* Technology groups                                                          */
/* -------------------------------------------------------------------------- */

/**
 * Groups the names already in content/tech.ts. Nothing new is introduced
 * here; if a name is added there it can be grouped here, and not before.
 */
export const techGroups: { label: string; items: string[] }[] = [
  { label: "Mobile", items: ["React Native"] },
  { label: "Backend", items: ["Node.js", "TypeScript"] },
  { label: "Data", items: ["PostgreSQL", "MongoDB"] },
  { label: "Cloud", items: ["AWS", "Firebase"] },
  { label: "Payments", items: ["Stripe"] },
  { label: "Distribution", items: ["Apple App Store", "Google Play"] },
];

/* -------------------------------------------------------------------------- */
/* Integrity                                                                  */
/* -------------------------------------------------------------------------- */

/**
 * The sourcing rule, enforced rather than described: every technology named
 * on this page must exist in content/tech.ts. Adding a name here without
 * adding it there fails the build instead of quietly shipping a claim.
 */
const known = new Set(tech.map((t) => t.name));
const unknown = [
  ...servicePillars.flatMap((p) => p.stack),
  ...techGroups.flatMap((g) => g.items),
].filter((name) => !known.has(name));

if (unknown.length > 0) {
  throw new Error(
    `content/services-page.ts names technologies that are not in content/tech.ts: ${[
      ...new Set(unknown),
    ].join(", ")}`,
  );
}
