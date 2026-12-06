import type { Metadata } from "next";
import { AURENONE_URL, AUREN_URL, CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/config";
import { ButtonLink, Container, Eyebrow, Reveal, Section, Tag, TextLink } from "@/components/ui";
import { ORG_ID, breadcrumbNode, jsonLdString, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AurenOne — modern POS for Sri Lankan shops",
  description:
    "AurenOne is a modern point-of-sale and shop management system for small and growing Sri Lankan businesses. Sell, track stock, manage customers and staff, in English and Sinhala, with offline selling. Monthly plans from LKR 3,000.",
  path: "/aurenone",
});

/**
 * Prices and limits mirror the default plans in the AurenOne product (LKR, monthly and annual).
 * They are configurable inside the product, so keep this table in step with the live plans.
 */
const plans = [
  {
    name: "Starter",
    monthly: "3,000",
    annual: "35,000",
    for: "One shop, one counter, a small team.",
    limits: ["1 branch", "1 register", "Up to 3 users"],
    note: "Two-factor sign-in included.",
  },
  {
    name: "Professional",
    monthly: "4,500",
    annual: "50,000",
    for: "A growing shop with several counters or a second branch.",
    limits: ["Up to 5 branches", "Up to 10 registers", "Up to 25 users"],
    note: "Adds custom roles, so you decide exactly what each person can do.",
    featured: true,
  },
  {
    name: "Enterprise",
    monthly: "6,000",
    annual: "65,000",
    for: "Chains and larger operations.",
    limits: ["Up to 100 branches", "Up to 500 registers", "Up to 1,000 users"],
    note: "Custom roles and the highest limits.",
  },
];

const benefits = [
  {
    title: "Built for how Sri Lankan shops work",
    body: "Run the whole shop in English or Sinhala, and let each person pick their own language. Names, receipts and messages follow.",
  },
  {
    title: "Keeps selling when the internet drops",
    body: "The till keeps taking cash and manual-card sales offline, then syncs safely when you are back online. Each sale uploads exactly once, and anything that conflicts is flagged for you, never silently changed.",
  },
  {
    title: "Stock you can trust",
    body: "Every sale, return, transfer and count writes to a stock ledger, so numbers are explainable. No silent stock changes. Reorder suggestions tell you what to buy and why.",
  },
  {
    title: "Know your real profit",
    body: "Costing (FIFO or weighted average) is stored on each sale line, so reports show profit, not just takings. Forecasts and unusual-sales alerts state their method and confidence.",
  },
  {
    title: "Customers who come back",
    body: "Customer profiles, credit sales with a limit, and a loyalty programme with tiers, points and rewards. Points and credit can be used as payment at the till.",
  },
  {
    title: "Your team, under control",
    body: "Cashier shifts with cash counts, supervisor approval codes for refunds and big discounts, attendance, rosters and leave. Everything important leaves an audit trail that cannot be quietly edited.",
  },
  {
    title: "Automation without a developer",
    body: "Auren Flow lets you build simple rules, such as telling the owner when stock is low, with test runs and approvals before anything sensitive happens.",
  },
  {
    title: "Find anything in a second",
    body: "Press Ctrl or Cmd + K to search products, customers and orders, or type what you want in plain words.",
  },
];

const differences = [
  ["English only, desktop only", "English and Sinhala, works in the browser on a PC, tablet or phone"],
  ["Stops when the internet stops", "Offline selling with safe, exactly-once sync"],
  ["Stock is a number someone edits", "Stock is a ledger: every change has a reason and a person"],
  ["Sales reports only", "Profit, forecasts and a data-health check that reconciles every report"],
  ["Pay a fixed licence up front", "Monthly plan, 14-day trial, cancel any time, cheaper if you pay yearly"],
];

const faqs = [
  {
    q: "Who is AurenOne for?",
    a: "Small and growing retail businesses in Sri Lanka: grocery and mini-marts, clothing and gift shops, hardware, and similar shops that sell at a counter and want honest stock and profit numbers.",
  },
  {
    q: "How much does it cost?",
    a: "Starter is LKR 3,000 a month, Professional LKR 4,500 and Enterprise LKR 6,000. Paying yearly is cheaper than twelve monthly payments: LKR 35,000, 50,000 and 65,000. Every plan starts with a 14-day trial.",
  },
  {
    q: "What do I need to start?",
    a: "A computer, tablet or phone with a browser. A barcode scanner and receipt printer are optional. You can import your products from a spreadsheet (CSV).",
  },
  {
    q: "Does it work without internet?",
    a: "Yes, for selling. Offline sales accept cash and manual card or bank tenders and sync when the connection returns. Online-only features, such as gateway card payments, need a connection.",
  },
  {
    q: "Can I take card payments online?",
    a: "Cash, manual card and bank transfer are live. A direct online card gateway integration is not available yet, and we will say so on this page when it is.",
  },
  {
    q: "Is my data safe?",
    a: "Each business’s data is kept separate, sign-in supports two-factor authentication, sessions and access are logged, and backups are encrypted. A support person can only see your account if you approve it, for a limited time.",
  },
  {
    q: "Can I cancel?",
    a: "Yes. You can cancel from the billing page. Moving to a smaller plan is blocked only while your usage (branches, registers or users) is above the smaller plan’s limits.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${AUREN_URL}/aurenone#app`,
      name: "AurenOne",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Point-of-sale and retail management for small and growing Sri Lankan businesses, in English and Sinhala.",
      url: `${AUREN_URL}/aurenone`,
      publisher: { "@id": ORG_ID },
      offers: plans.map((p) => ({
        "@type": "Offer",
        name: p.name,
        price: p.monthly.replace(/,/g, ""),
        priceCurrency: "LKR",
        priceSpecification: { "@type": "UnitPriceSpecification", billingDuration: "P1M", price: p.monthly.replace(/,/g, ""), priceCurrency: "LKR" },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    breadcrumbNode("AurenOne", "/aurenone"),
  ],
};

export default function AurenOnePage() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />

      {/* Hero */}
      <section aria-labelledby="one-title" data-tone="inverted" className="bg-ink text-white">
        <Container className="py-20 md:py-32">
          <Eyebrow>AurenOne · POS for retail · English and Sinhala</Eyebrow>
          <h1
            id="one-title"
            className="mt-5 max-w-4xl text-[clamp(2.5rem,6.4vw,5.5rem)] font-medium leading-[0.96] tracking-display"
          >
            The whole shop. One calm system.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-gray-300">
            AurenOne is a modern point of sale for small and growing shops. Sell fast, keep honest
            stock, know your real profit and look after your team, without a big up-front cost. Plans
            start at LKR 3,000 a month.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={AURENONE_URL} variant="glow">
              Start a 14-day trial
            </ButtonLink>
            <ButtonLink href="#pricing" variant="secondary">
              See monthly plans
            </ButtonLink>
          </div>
        </Container>
        <div className="border-t border-line">
          <Container className="grid divide-line text-sm md:grid-cols-4 md:divide-x">
            {[
              ["Languages", "English + Sinhala"],
              ["Works", "Online and offline"],
              ["Trial", "14 days"],
              ["Billing", "Monthly or annual"],
            ].map(([k, v]) => (
              <div key={k} className="py-6 md:px-8 md:first:pl-0 md:last:pr-0">
                <div className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-gray-400">{k}</div>
                <div className="mt-1.5 font-medium tracking-[-0.01em]">{v}</div>
              </div>
            ))}
          </Container>
        </div>
      </section>

      {/* Why */}
      <Section id="why" index="01" label="Why AurenOne" tone="dark" labelledBy="why-title">
        <Reveal>
          <h2 id="why-title" className="max-w-3xl text-4xl font-medium leading-[1] tracking-display md:text-6xl">
            Not a traditional POS.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">
            Most small-shop systems stop at the till. AurenOne treats stock, customers, staff and
            profit as one connected picture, and shows its working.
          </p>
        </Reveal>
        <ul className="mt-16 grid border-t border-line md:grid-cols-2 md:gap-x-16">
          {benefits.map((b, i) => (
            <li key={b.title} className="border-b border-line py-8">
              <Reveal delay={(i % 4) * 0.05}>
                <span className="font-mono text-[0.6875rem] tracking-[0.18em] text-gray-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-xl font-medium tracking-[-0.02em]">{b.title}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-gray-300">{b.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* Comparison */}
      <Section id="difference" index="02" label="The difference" tone="dark" labelledBy="diff-title">
        <h2 id="diff-title" className="max-w-3xl text-4xl font-medium leading-[1] tracking-display md:text-5xl">
          What changes when you switch.
        </h2>
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <caption className="sr-only">Traditional POS compared with AurenOne</caption>
            <thead>
              <tr className="border-b border-line">
                {["Traditional POS", "AurenOne"].map((h) => (
                  <th key={h} scope="col" className="py-3 pr-8 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-gray-400">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {differences.map(([a, b]) => (
                <tr key={a} className="border-b border-line align-top">
                  <td className="py-4 pr-8 text-gray-400">{a}</td>
                  <td className="py-4 pr-8">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Pricing */}
      <Section id="pricing" index="03" label="Monthly plans" tone="dark" labelledBy="pricing-title">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="pricing-title" className="text-4xl font-medium leading-[1] tracking-display md:text-6xl lg:col-span-7">
            Pay monthly. Grow when you are ready.
          </h2>
          <p className="text-lg leading-relaxed text-gray-300 lg:col-span-4 lg:col-start-9">
            Every plan includes the full product: POS, stock, customers, loyalty, reports and
            automation. Plans differ by how many branches, registers and people you need. Start with
            a 14-day trial.
          </p>
        </div>
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <article
              key={p.name}
              className={`flex flex-col border p-8 ${p.featured ? "border-white" : "border-line"}`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-medium tracking-[-0.02em]">{p.name}</h3>
                {p.featured && <Tag className="text-gray-300">Most popular</Tag>}
              </div>
              <p className="mt-6 text-5xl font-medium tracking-display">
                <span className="mr-2 align-top text-base font-normal text-gray-400">LKR</span>
                {p.monthly}
                <span className="ml-1 text-base font-normal text-gray-400">/month</span>
              </p>
              <p className="mt-2 text-xs text-gray-400">or LKR {p.annual} a year (cheaper than 12 months)</p>
              <p className="mt-6 text-gray-300">{p.for}</p>
              <ul className="mt-6 divide-y divide-line border-y border-line text-sm">
                {p.limits.map((l) => (
                  <li key={l} className="py-3">{l}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-gray-300">{p.note}</p>
              <div className="mt-auto pt-8">
                <ButtonLink href={AURENONE_URL} variant={p.featured ? "glow" : "secondary"}>
                  Start free trial
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-gray-400">
          Prices are in Sri Lankan rupees per business per month. Taxes are set up per business
          inside the product. Plan limits and prices are managed by Auren and may change; the plan
          shown when you subscribe is the one that applies.
        </p>
      </Section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="one-faq-title" data-tone="inverted" className="border-t border-line bg-ink text-white">
        <Container className="grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Questions</Eyebrow>
            <h2 id="one-faq-title" className="mt-4 text-3xl font-medium tracking-display md:text-5xl">
              About AurenOne.
            </h2>
          </div>
          <dl className="divide-y divide-line border-y border-line lg:col-span-7">
            {faqs.map((f) => (
              <div key={f.q} className="py-6">
                <dt className="text-lg font-medium tracking-[-0.02em]">{f.q}</dt>
                <dd className="mt-2 max-w-xl leading-relaxed text-gray-300">{f.a}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* CTA */}
      <Section tone="dark" labelledBy="one-cta-title">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <h2 id="one-cta-title" className="text-4xl font-medium leading-[1] tracking-display md:text-6xl lg:col-span-8">
            Open your shop on AurenOne this week.
          </h2>
          <div className="lg:col-span-4">
            <p className="text-lg leading-relaxed text-gray-400">
              Try it free for 14 days. Questions first? Email{" "}
              <a className="underline underline-offset-4" href={`mailto:${CONTACT_MAILTO}`}>{CONTACT_EMAIL}</a>.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <ButtonLink href={AURENONE_URL}>Start free trial</ButtonLink>
              <TextLink href="/">Back to Auren</TextLink>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
