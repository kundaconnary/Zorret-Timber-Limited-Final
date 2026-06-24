import Image from "next/image";
import { SiteHeader } from "@/components/site-header";

const services = [
  {
    title: "Logistics",
    text: "Hazardous and non-hazardous material transport, fleet coordination, and supply chain support for industrial projects.",
    icon: "01",
  },
  {
    title: "Petroleum Products",
    text: "Diesel, HFO, diluents, fuel supply, delivery planning, and dependable petroleum support for active operations.",
    icon: "02",
  },
  {
    title: "Mining Supplies",
    text: "Equipment, tools, consumables, drill rods, bits, hoses, pumps, and mechanical spares for demanding sites.",
    icon: "03",
  },
  {
    title: "Maintenance & Labour Hire",
    text: "Mechanical, electrical, maintenance, and general labour support delivered by disciplined technical teams.",
    icon: "04",
  },
  {
    title: "Construction Works",
    text: "Infrastructure and building works backed by project coordination, site safety, and practical execution.",
    icon: "05",
  },
  {
    title: "Silviculture & Forestry",
    text: "Planting, harvesting, forestry management, and conservation-minded field services rooted in the company heritage.",
    icon: "06",
  },
  {
    title: "General Dealers",
    text: "Reliable sourcing and distribution of industrial goods, project materials, and operational supplies.",
    icon: "07",
  },
  {
    title: "Consultancy",
    text: "Technical advice, operational planning, supplier coordination, and efficiency support across industrial sectors.",
    icon: "08",
  },
  {
    title: "Drill Rods & Bits",
    text: "Durable drilling consumables selected for mine-site performance and longer operating life.",
    icon: "09",
  },
  {
    title: "Hydraulic Hoses & Fixtures",
    text: "Hoses, fittings, and fixtures for heavy machinery exposed to rugged operating conditions.",
    icon: "10",
  },
  {
    title: "Water Pumps",
    text: "Mining, water handling, and slurry support equipment sourced for practical site requirements.",
    icon: "11",
  },
  {
    title: "Mechanical Spares",
    text: "Critical spares and support parts that help teams reduce downtime and maintain operating continuity.",
    icon: "12",
  },
];

const process = [
  {
    title: "Client Engagement",
    text: "Clarify site needs, deadlines, operating context, compliance expectations, and procurement priorities.",
  },
  {
    title: "Tailored Planning",
    text: "Build a practical supply, delivery, or service plan around safety, cost, continuity, and response time.",
  },
  {
    title: "Expert Execution",
    text: "Coordinate skilled teams, reliable suppliers, transport, and delivery through disciplined project controls.",
  },
  {
    title: "Quality Assurance",
    text: "Check specifications, documentation, communication, and delivery quality before completion is accepted.",
  },
  {
    title: "After-Service Support",
    text: "Maintain feedback loops, support records, maintenance follow-up, and warranty accountability where relevant.",
  },
];

const values = ["Integrity", "Excellence", "Teamwork", "Accountability", "Fairness", "Innovation"];

const trustItems = [
  "Established 2019",
  "Zambia-Based",
  "Copperbelt Operations",
  "Mining & Industrial Focus",
  "Safety-Led Delivery",
  "After-Service Management",
];

const industries = [
  "Mining",
  "Petroleum & Fuel",
  "Construction",
  "Forestry",
  "Industrial Operations",
  "Public & Private Sector Projects",
];

const reasons = [
  {
    title: "Safety & Compliance",
    text: "A serious approach to documentation, site discipline, and operational risk management.",
  },
  {
    title: "Reliable Delivery",
    text: "Supply and logistics planning designed around real industrial deadlines and continuity needs.",
  },
  {
    title: "Integrated Capability",
    text: "Mining supplies, fuel, construction, forestry, labour, and consultancy under one practical partner.",
  },
  {
    title: "After-Service Culture",
    text: "Support does not stop at delivery; follow-up and accountability are part of the operating model.",
  },
];

const compliance = [
  "Registered Zambian company",
  "VAT registered",
  "Tax compliant",
  "Procurement documents available on request",
];

function SectionHeading({
  eyebrow,
  title,
  text,
  tone = "light",
}: {
  eyebrow: string;
  title: string;
  text?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className="max-w-3xl">
      <p
        className={`text-sm font-bold uppercase ${
          tone === "dark" ? "text-[#f59e0b]" : "text-[#064e3b]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-headline mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${
          tone === "dark" ? "text-white" : "text-[#1a1c1e]"
        }`}
      >
        {title}
      </h2>
      {text ? (
        <p
          className={`mt-5 text-base leading-8 sm:text-lg ${
            tone === "dark" ? "text-slate-300" : "text-[#44474a]"
          }`}
        >
          {text}
        </p>
      ) : null}
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-[#1a1c1e]">
      {label}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="h-12 rounded-sm border border-[#cbd5e1] bg-[#f8fafc] px-4 text-sm text-[#171b29] outline-none transition placeholder:text-[#94a3b8] focus:border-[#1a1c1e] focus:bg-white focus:shadow-[0_0_0_3px_rgba(245,158,11,0.18)]"
      />
    </label>
  );
}

export default function Home() {
  return (
    <main id="home" className="min-h-screen bg-[#faf8ff] text-[#171b29]">
      <SiteHeader />

      <section className="relative isolate overflow-hidden bg-[#1a1c1e] pt-24 text-white">
        <Image
          src="/zorret/hero-mining-logistics.png"
          alt="Industrial mining and logistics site for Zorret Timber"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(26,28,30,0.96),rgba(26,28,30,0.78)_50%,rgba(26,28,30,0.36))]" />
        <div className="industrial-grid absolute inset-0 -z-10 opacity-80" />

        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.82fr] lg:px-8 lg:py-20">
          <div className="reveal-up flex min-h-[58vh] flex-col justify-center">
            <p className="w-fit rounded-sm border border-[#f59e0b]/50 bg-[#f59e0b]/12 px-4 py-2 text-sm font-bold uppercase text-[#fbbf24]">
              Industrial Excellence & Zambian Reliability
            </p>
            <h1 className="font-headline mt-7 max-w-5xl text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
              Zorret Timber Limited
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl">
              Integrated mining, logistics, petroleum, construction, maintenance, forestry, and supply
              solutions for Zambia&apos;s demanding industrial sectors.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center rounded-sm bg-[#f59e0b] px-7 text-sm font-bold uppercase text-white shadow-[0_18px_36px_rgba(245,158,11,0.28)] transition hover:bg-[#d97706]"
              >
                Request Quote
              </a>
              <a
                href="#services"
                className="inline-flex h-12 items-center justify-center rounded-sm border border-white/30 px-7 text-sm font-bold uppercase text-white transition hover:border-[#f59e0b] hover:bg-white/10"
              >
                View Services
              </a>
            </div>
          </div>

          <div className="reveal-up grid content-end gap-4">
            <div className="grid grid-cols-2 gap-3">
              {trustItems.slice(0, 4).map((item) => (
                <div key={item} className="rounded-sm border border-white/14 bg-white/10 p-4 backdrop-blur">
                  <p className="text-sm font-bold text-white">{item}</p>
                </div>
              ))}
            </div>
            <div className="rounded-sm border border-[#f59e0b]/30 bg-[#064e3b]/80 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.28)] backdrop-blur">
              <p className="text-sm font-bold uppercase text-[#fbbf24]">Procurement Ready</p>
              <p className="mt-3 text-lg font-semibold leading-7">
                Built for corporate buyers who need supplier clarity, responsive communication, and
                operational accountability.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#e2e8f0] bg-white px-4 py-5 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {trustItems.map((item) => (
            <div key={item} className="rounded-sm border border-[#e2e8f0] bg-[#f8fafc] px-4 py-3">
              <p className="text-sm font-semibold text-[#334155]">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="section-anchor bg-[#faf8ff] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.88fr_1fr] lg:items-start">
          <SectionHeading
            eyebrow="About Zorret"
            title="A diversified Zambian company built for demanding industrial work."
            text="Established in September 2019, Zorret Timber Limited provides tailored industrial solutions across logistics, petroleum products, mining supplies, maintenance, construction, silviculture, general trading, and consultancy."
          />
          <div className="grid gap-4">
            <div className="steel-panel rounded-sm p-7">
              <h3 className="font-headline text-2xl font-bold text-[#1a1c1e]">Vision</h3>
              <p className="mt-4 leading-8 text-[#44474a]">
                To become a leading provider of integrated and innovative solutions across multiple
                sectors while contributing to Zambia&apos;s economic growth, infrastructure development,
                and national progress through excellence, integrity, and reliability.
              </p>
            </div>
            <div className="rounded-sm border border-[#064e3b]/25 bg-[#064e3b] p-7 text-white shadow-[0_24px_60px_rgba(6,78,59,0.18)]">
              <h3 className="font-headline text-2xl font-bold">Mission</h3>
              <p className="mt-4 leading-8 text-emerald-50">
                To deliver exceptional value by offering efficient solutions tailored to diverse client
                needs, with strong focus on quality, safety standards, sustainable practices, long-term
                client satisfaction, and operational excellence.
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {values.map((value) => (
            <div key={value} className="rounded-sm border border-[#e2e8f0] bg-white p-5">
              <p className="text-sm font-bold uppercase text-[#064e3b]">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="section-anchor bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Service Matrix"
            title="Supply, technical support, and project delivery across the industrial value chain."
            text="Every service is positioned around reliability, safety, clean communication, and continuity for industrial and mining clients."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="group rounded-sm border border-[#e2e8f0] bg-white p-6 transition hover:-translate-y-1 hover:border-t-[#064e3b] hover:shadow-[0_24px_60px_rgba(26,28,30,0.08)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-sm bg-[#1a1c1e] font-mono text-sm font-bold text-[#f59e0b]">
                    {service.icon}
                  </span>
                  <a
                    href="#contact"
                    className="text-sm font-bold text-[#f59e0b] transition group-hover:text-[#064e3b]"
                  >
                    Request Service
                  </a>
                </div>
                <h3 className="font-headline mt-7 text-xl font-bold text-[#1a1c1e]">{service.title}</h3>
                <p className="mt-4 leading-7 text-[#44474a]">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[#1a1c1e] px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.86fr_1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Industries Served"
              title="Built for mining, fuel, construction, forestry, and industrial operations."
              text="Zorret supports large industrial and mining companies in Zambia, alongside public and private sector projects requiring dependable procurement and site support."
              tone="dark"
            />
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {industries.map((industry) => (
                <div key={industry} className="rounded-sm border border-white/12 bg-white/8 p-5">
                  <p className="font-semibold text-white">{industry}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-sm border border-white/12">
            <Image
              src="/zorret/mining-drill-rig.png"
              alt="Heavy duty mining drill rig operating on site"
              fill
              sizes="(min-width: 1024px) 48vw, 92vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(26,28,30,0.94),rgba(26,28,30,0))] p-7">
              <p className="max-w-md text-lg font-semibold text-white">
                Practical industrial support for operations where uptime, safety, and delivery timing
                matter.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="section-anchor bg-[#faf8ff] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1fr] lg:items-end">
            <SectionHeading
              eyebrow="Work Process"
              title="A disciplined path from first engagement to after-service support."
            />
            <p className="max-w-2xl leading-8 text-[#44474a]">
              The process is designed for corporate procurement teams and site managers who need clarity,
              traceability, and responsive execution.
            </p>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-5">
            {process.map((step, index) => (
              <article key={step.title} className="rounded-sm border border-[#e2e8f0] bg-white p-6">
                <p className="font-mono text-sm font-bold text-[#f59e0b]">0{index + 1}</p>
                <h3 className="font-headline mt-5 text-lg font-bold text-[#1a1c1e]">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#44474a]">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="why-us" className="section-anchor bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.88fr_1fr] lg:items-center">
          <div className="relative min-h-[460px] overflow-hidden rounded-sm border border-[#e2e8f0]">
            <Image
              src="/zorret/logistics-hub.png"
              alt="Logistics hub with trucks and containers being loaded"
              fill
              sizes="(min-width: 1024px) 44vw, 92vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Why Choose Zorret"
              title="A serious partner for clients that value reliability and operational integrity."
              text="The company is committed to quality, safety, compliance, sustainable growth, and long-term client relationships."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {reasons.map((reason) => (
                <div key={reason.title} className="rounded-sm border border-[#e2e8f0] bg-[#f8fafc] p-6">
                  <h3 className="font-headline text-lg font-bold text-[#1a1c1e]">{reason.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#44474a]">{reason.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#064e3b] px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-stretch">
          <div>
            <SectionHeading
              eyebrow="After-Service Management"
              title="Support that continues after delivery."
              text="Zorret supports clients through technical follow-up, maintenance support, feedback systems, training support, service history records, warranty tracking, and accountability after project completion."
              tone="dark"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {["Technical support", "Maintenance services", "Feedback systems", "Warranty tracking"].map(
              (item) => (
                <div key={item} className="rounded-sm border border-white/14 bg-white/10 p-6">
                  <p className="text-lg font-semibold text-white">{item}</p>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#faf8ff] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Compliance & Trust"
            title="Professional documentation available for serious procurement reviews."
            text="The public site keeps trust messaging professional without exposing private certificate numbers or sensitive compliance records."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {compliance.map((item) => (
              <div key={item} className="rounded-sm border border-[#e2e8f0] bg-white p-6">
                <p className="font-semibold text-[#1a1c1e]">{item}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-7 text-[#64748b]">
            Partner, mandate, lubricant distribution, and product authorization claims should be confirmed
            before publication.
          </p>
        </div>
      </section>

      <section id="contact" className="section-anchor bg-[#1a1c1e] px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.86fr_1fr]">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Request a quote or discuss project requirements."
              text="For mining, logistics, petroleum, construction, forestry, maintenance, supply, and consultancy enquiries, contact the Zorret Timber Limited team directly."
              tone="dark"
            />
            <div className="mt-9 grid gap-3 text-slate-200">
              <a href="tel:+260977568161" className="rounded-sm border border-white/12 bg-white/8 p-4">
                +260 977 568161
              </a>
              <a href="tel:+260977512664" className="rounded-sm border border-white/12 bg-white/8 p-4">
                +260 977 512664
              </a>
              <a href="tel:+260979037405" className="rounded-sm border border-white/12 bg-white/8 p-4">
                +260 979 037405
              </a>
              <a href="mailto:info@zorret.com" className="rounded-sm border border-white/12 bg-white/8 p-4">
                info@zorret.com
              </a>
              <div className="rounded-sm border border-white/12 bg-white/8 p-4">
                Plot 2/4450 Riverside Drive, Riverside, Chingola, Copperbelt Province, Zambia
              </div>
            </div>
            <a
              href="https://wa.me/260977568161?text=Hello%20Zorret%20Timber%20Limited%2C%20I%20would%20like%20to%20request%20a%20quote."
              className="mt-6 inline-flex h-12 items-center justify-center rounded-sm bg-[#f59e0b] px-6 text-sm font-bold uppercase text-white transition hover:bg-[#d97706]"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div className="rounded-sm border border-white/12 bg-white p-6 text-[#171b29] shadow-[0_28px_70px_rgba(0,0,0,0.28)] sm:p-8">
            <form action="mailto:info@zorret.com" method="post" encType="text/plain" className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" name="name" placeholder="Your name" />
                <Field label="Company" name="company" placeholder="Company name" />
                <Field label="Email" name="email" type="email" placeholder="name@company.com" />
                <Field label="Phone" name="phone" placeholder="+260 ..." />
              </div>
              <label className="grid gap-2 text-sm font-semibold text-[#1a1c1e]">
                Service Needed
                <select
                  name="service"
                  className="h-12 rounded-sm border border-[#cbd5e1] bg-[#f8fafc] px-4 text-sm text-[#171b29] outline-none transition focus:border-[#1a1c1e] focus:bg-white focus:shadow-[0_0_0_3px_rgba(245,158,11,0.18)]"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((service) => (
                    <option key={service.title} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[#1a1c1e]">
                Message
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Tell us about your project, site, timeline, and supply requirements."
                  className="resize-none rounded-sm border border-[#cbd5e1] bg-[#f8fafc] px-4 py-3 text-sm text-[#171b29] outline-none transition placeholder:text-[#94a3b8] focus:border-[#1a1c1e] focus:bg-white focus:shadow-[0_0_0_3px_rgba(245,158,11,0.18)]"
                />
              </label>
              <button
                type="submit"
                className="h-12 rounded-sm bg-[#f59e0b] px-7 text-sm font-bold uppercase text-white transition hover:bg-[#d97706]"
              >
                Send Enquiry
              </button>
            </form>
            <div className="mt-7 rounded-sm border border-dashed border-[#cbd5e1] bg-[#f8fafc] p-5">
              <p className="text-sm font-semibold text-[#334155]">Location</p>
              <p className="mt-2 text-sm leading-7 text-[#64748b]">
                Riverside, Chingola, Copperbelt Province, Zambia. Map integration can be connected when
                the preferred map provider is confirmed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#111315] px-4 py-10 text-slate-300 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_1.2fr_1fr]">
          <div>
            <p className="font-headline text-xl font-bold text-white">Zorret Timber Limited</p>
            <p className="mt-3 text-sm leading-7">
              Integrated industrial, mining, logistics, petroleum, construction, and supply solutions.
            </p>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {services.slice(0, 8).map((service) => (
              <a key={service.title} href="#services" className="text-sm hover:text-[#f59e0b]">
                {service.title}
              </a>
            ))}
          </div>
          <div className="text-sm leading-7">
            <p>Plot 2/4450 Riverside Drive, Chingola</p>
            <p>info@zorret.com</p>
            <p>+260 977 568161</p>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-6 text-xs text-slate-500">
          Copyright {new Date().getFullYear()} Zorret Timber Limited. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
