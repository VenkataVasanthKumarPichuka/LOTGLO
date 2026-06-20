import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import { SERVICES } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.short,
    keywords: `${service.title}, staffing, HR services, ${service.title} India`,
    openGraph: {
      title: `${service.title} | LOTGLO SOFTWARE (OPC) PRIVATE LIMITED`,
      description: service.short,
      url: `https://lotgloglobaltech.in/services/${slug}`,
    },
    alternates: { canonical: `https://lotgloglobaltech.in/services/${slug}` },
  };
}

// ─── Per-service image config ────────────────────────────────────────────────
const SERVICE_IMAGES: Record<
  string,
  {
    s1: {
      src: string;
      alt: string;
      aspect: string;
      badge: { title: string; sub: string };
    };
    s2?: {
      src: string;
      alt: string;
      portrait?: boolean;
      badge: { title: string; stat: string; sub: string };
    };
    s3?: {
      src: string;
      alt: string;
      aspect: string;
      badge: { title: string; sub: string };
    };
  }
> = {
  "facility-management": {
    s1: {
      src: "/Lotglo-About1.jpg",
      alt: "Professional facility management team overseeing a modern commercial space",
      aspect: "aspect-[4/3]",
      badge: {
        title: "Multi-Site Management",
        sub: "Centralised facility operations",
      },
    },
    s2: {
      src: "/Lotglo-About2.jpg",
      alt: "Facility operations team conducting preventive maintenance checks",
      portrait: true,
      badge: { title: "Uptime", stat: "99%", sub: "SLA-backed delivery" },
    },
    s3: {
      src: "/Lotglo-About3.jpg",
      alt: "Vendor coordination and compliance management for facility services",
      aspect: "aspect-[4/3]",
      badge: {
        title: "Fully Compliant",
        sub: "Safety & statutory standards",
      },
    },
  },
  "it-software-services": {
    s1: {
      src: "/Lotglo-Service_1.jpeg",
      alt: "Software engineering team building custom digital solutions",
      aspect: "aspect-[4/3]",
      badge: {
        title: "Full-Cycle Development",
        sub: "Architecture to deployment",
      },
    },
    s2: {
      src: "/Lotglo-Industry2.jpg",
      alt: "Technology team reviewing agile sprint outcomes and delivery milestones",
      portrait: true,
      badge: { title: "Delivery", stat: "Agile", sub: "Milestone-based" },
    },
    s3: {
      src: "/Lotglo-Industry1.jpg",
      alt: "Dedicated engineering teams aligned to client tech stack and goals",
      aspect: "aspect-[4/3]",
      badge: {
        title: "Dedicated Teams",
        sub: "Aligned to your stack",
      },
    },
  },
  "ai-automation": {
    s1: {
      src: "/Lotglo-Service_1.jpeg",
      alt: "AI automation systems reducing manual effort and improving business accuracy",
      aspect: "aspect-video",
      badge: {
        title: "Process Automation",
        sub: "Eliminate repetitive workflows",
      },
    },
    s2: {
      src: "/Lotglo-Industry2.jpg",
      alt: "Data analytics dashboard providing real-time business insights",
      portrait: false,
      badge: { title: "Impact", stat: "60%", sub: "Manual effort reduced" },
    },
    s3: {
      src: "/Lotglo-Industry1.jpg",
      alt: "AI chatbot and predictive system integrated into business operations",
      aspect: "aspect-[2/3]",
      badge: {
        title: "AI-First",
        sub: "Measurable ROI from day one",
      },
    },
  },
  "gcc-services": {
    s1: {
      src: "/Lotglo-Offshore_staffing.jpg",
      alt: "Global Capability Center team operating seamlessly from India",
      aspect: "aspect-video",
      badge: {
        title: "GCC in India",
        sub: "End-to-end setup & operations",
      },
    },
  },
  "business-consulting": {
    s1: {
      src: "/Lotglo-Industry2.jpg",
      alt: "Business consultants presenting transformation strategy to leadership team",
      aspect: "aspect-[4/3]",
      badge: {
        title: "Strategic Advisory",
        sub: "Growth & efficiency focused",
      },
    },
    s2: {
      src: "/Lotglo-Industry1.jpg",
      alt: "Consulting team co-creating a business transformation roadmap",
      portrait: true,
      badge: { title: "Outcomes", stat: "Real", sub: "Long-term impact" },
    },
    s3: {
      src: "/Lotglo-About2.jpg",
      alt: "Organisational design and change management support in action",
      aspect: "aspect-[4/3]",
      badge: {
        title: "Hands-On",
        sub: "Implementation support included",
      },
    },
  },
};

// ─── Per-service Section 2 text config ───────────────────────────────────────
const SERVICE_S2: Record<
  string,
  {
    pill: string;
    heading: string;
    highlight: string;
    body: string;
    stats: { stat: string; label: string }[];
    cta: string;
  }
> = {
  "facility-management": {
    pill: "Our Approach",
    heading: "Centralised Operations,",
    highlight: "Zero Downtime",
    body: "We manage multi-site facilities across India with SLA-backed service delivery, preventive maintenance programs and full statutory compliance. Your spaces run efficiently so your teams can focus on what matters most.",
    stats: [
      { stat: "99%", label: "Uptime SLA" },
      { stat: "Multi-site", label: "Centralised management" },
      { stat: "100%", label: "Compliance managed" },
      { stat: "24/7", label: "Operations support" },
    ],
    cta: "Discuss your facilities",
  },
  "it-software-services": {
    pill: "Our Delivery",
    heading: "Agile Engineering,",
    highlight: "Built for Scale",
    body: "Our dedicated engineering teams work in your time zone, aligned to your tech stack and delivery culture. From architecture to deployment, we deliver full-cycle software projects with transparent milestone reporting.",
    stats: [
      { stat: "Full-cycle", label: "End-to-end delivery" },
      { stat: "Agile", label: "Milestone-based sprints" },
      { stat: "Dedicated", label: "Engineering teams" },
      { stat: "Post-launch", label: "Support included" },
    ],
    cta: "Start your project",
  },
  "ai-automation": {
    pill: "Our Impact",
    heading: "Practical AI That",
    highlight: "Delivers Real ROI",
    body: "We don't just implement AI — we embed it into your operations for measurable outcomes. From intelligent process automation to predictive analytics, our solutions reduce manual effort by up to 60% and improve decision accuracy.",
    stats: [
      { stat: "60%", label: "Manual effort reduced" },
      { stat: "24/7", label: "AI chatbot availability" },
      { stat: "Real-time", label: "Analytics dashboards" },
      { stat: "Day 1", label: "ROI tracking begins" },
    ],
    cta: "Get AI strategy consultation",
  },
  "business-consulting": {
    pill: "Our Method",
    heading: "Strategy That",
    highlight: "Gets Implemented",
    body: "Our consulting teams don't just deliver decks — we work alongside your leadership to co-create roadmaps, manage change and ensure transformation sticks. From process optimisation to GCC feasibility, we deliver outcomes, not just advice.",
    stats: [
      { stat: "Hands-on", label: "Implementation support" },
      { stat: "360°", label: "Business diagnostics" },
      { stat: "Long-term", label: "Partnership model" },
      { stat: "Proven", label: "Transformation frameworks" },
    ],
    cta: "Book a consulting session",
  },
};

// ─── Per-service CTA text ─────────────────────────────────────────────────────
const SERVICE_CTA: Record<
  string,
  { heading: string; sub: string; btn: string }
> = {
  "facility-management": {
    heading: "Ready to optimize your facilities?",
    sub: "Our specialists respond within one business day with a tailored facility management plan for your sites.",
    btn: "Request a call",
  },
  "it-software-services": {
    heading: "Ready to build your next product?",
    sub: "Our engineering team will assess your requirements and respond within one business day with a delivery plan.",
    btn: "Request a call",
  },
  "ai-automation": {
    heading: "Ready to automate smarter?",
    sub: "Our AI specialists respond within one business day with an automation strategy tailored to your business.",
    btn: "Get AI consultation",
  },
  "gcc-services": {
    heading: "Ready to launch your GCC?",
    sub: "Our GCC specialists respond within one business day with a cost model and setup roadmap tailored to you.",
    btn: "Start your GCC",
  },
  "business-consulting": {
    heading: "Ready to transform your business?",
    sub: "Our consulting team respond within one business day with an initial diagnostic and engagement proposal.",
    btn: "Request a call",
  },
};

export default async function ServiceDetail({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const Icon = service.icon;
  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);
  const imgs = SERVICE_IMAGES[slug];
  const s2text = SERVICE_S2[slug];
  const cta = SERVICE_CTA[slug] ?? SERVICE_CTA["facility-management"];

  const isOffshore = slug === "gcc-services";

  return (
    <div>
      <PageHero
        title={service.hero}
        subtitle={service.intro}
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: service.title },
        ]}
      />

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 1 — Intro + Key Benefits  |  Hero Image (all 4 services)
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left — title, intro, benefits */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="w-14 h-14 rounded-2xl bg-brand-600 text-white grid place-items-center shrink-0">
                  <Icon className="w-7 h-7" />
                </span>
                <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">
                  {service.title}
                </h1>
              </div>

              <p className="text-slate-600 leading-relaxed mb-8">
                {service.intro}
              </p>

              <h2 className="text-xl font-bold text-slate-900 mb-4">
                Key Benefits
              </h2>
              <ul className="grid gap-3">
                {service.benefits.map((b) => (
                  <li
                    key={b}
                    className="flex gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200"
                  >
                    <CheckCircle2 className="w-5 h-5 text-brand-600 mt-0.5 shrink-0" />
                    <span className="text-sm text-slate-700">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right — Section 1 image
                FIX: overflow-visible on outer wrapper so the absolute badge
                is never clipped. overflow-hidden is scoped to the inner
                image div only, keeping the rounded corners on the photo. */}
            {imgs?.s1 ? (
              <div className="relative rounded-3xl overflow-visible shadow-2xl">
                <div
                  className={`relative w-full overflow-hidden rounded-3xl ${imgs.s1.aspect}`}
                >
                  <Image
                    src={imgs.s1.src}
                    alt={imgs.s1.alt}
                    fill
                    className="object-cover object-center"
                    priority
                  />
                </div>
                <div className="absolute bottom-5 left-5 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg">
                  <p className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                    {imgs.s1.badge.title}
                  </p>
                  <p className="text-sm text-slate-700 mt-0.5">
                    {imgs.s1.badge.sub}
                  </p>
                </div>
              </div>
            ) : (
              <div className="aspect-[4/3] rounded-3xl bg-brand-50 flex items-center justify-center">
                <Icon className="w-24 h-24 text-brand-200" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 2 — Talent / Training feature  |  Portrait or near-sq image
          (permanent, contract, hire-train-deploy only — offshore uses stat grid)
      ══════════════════════════════════════════════════════════════════════ */}
      {!isOffshore && imgs?.s2 && s2text && (
        <section className="py-20 bg-slate-50">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left — portrait/near-sq image
                  FIX: Badge moved OUTSIDE the overflow-hidden image container
                  so it never sits on top of faces. It renders below the photo
                  as a normal flow element. */}
              <div className="relative">
                <div className="absolute -bottom-6 -left-6 w-56 h-56 bg-brand-100 rounded-3xl -z-10" />
                <div className="relative w-full max-w-sm mx-auto lg:max-w-none rounded-3xl overflow-hidden shadow-2xl">
                  {imgs.s2.portrait ? (
                    /* Portrait: render at natural height with h-auto — no cropping */
                    <Image
                      src={imgs.s2.src}
                      alt={imgs.s2.alt}
                      width={480}
                      height={640}
                      className="w-full h-auto block"
                    />
                  ) : (
                    /* Near-square (HTD Image 2): use aspect-[4/5] with fill */
                    <div className="relative w-full aspect-[4/5]">
                      <Image
                        src={imgs.s2.src}
                        alt={imgs.s2.alt}
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                  )}
                  {/* Badge intentionally removed from inside overflow-hidden ↑ */}
                </div>

                {/* Badge now sits below the image — never overlaps faces */}
                <div className="mt-3 ml-2 inline-flex flex-col bg-brand-600 text-white rounded-xl px-4 py-2.5 shadow-lg">
                  <p className="text-xs font-bold uppercase tracking-wider">
                    {imgs.s2.badge.title}
                  </p>
                  <p className="text-2xl font-extrabold leading-none mt-1">
                    {imgs.s2.badge.stat}
                  </p>
                  <p className="text-xs opacity-80 mt-0.5">
                    {imgs.s2.badge.sub}
                  </p>
                </div>
              </div>

              {/* Right — text + stats */}
              <div className="lg:pt-8">
                <div className="inline-flex items-center gap-2 bg-brand-50 border border-brand-200 rounded-full px-4 py-1.5 mb-5">
                  <span className="w-2 h-2 bg-brand-600 rounded-full" />
                  <span className="text-xs font-bold text-brand-700 uppercase tracking-wider">
                    {s2text.pill}
                  </span>
                </div>

                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-5">
                  {s2text.heading}{" "}
                  <span className="text-brand-600">{s2text.highlight}</span>
                </h2>

                <p className="text-slate-600 leading-relaxed mb-8">
                  {s2text.body}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  {s2text.stats.map(({ stat, label }) => (
                    <div
                      key={label}
                      className="bg-white rounded-2xl border border-slate-200 p-5"
                    >
                      <p className="text-2xl font-extrabold text-brand-600">
                        {stat}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">{label}</p>
                    </div>
                  ))}
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-brand-600 text-white rounded-full px-6 py-3 text-sm font-semibold hover:bg-brand-700 transition-colors"
                >
                  {s2text.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 2 (OFFSHORE ONLY) — Rich stat grid (no second image available)
      ══════════════════════════════════════════════════════════════════════ */}
      {isOffshore && (
        <section className="py-20 bg-slate-50">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-brand-50 border border-brand-200 rounded-full px-4 py-1.5 mb-5">
                <span className="w-2 h-2 bg-brand-600 rounded-full" />
                <span className="text-xs font-bold text-brand-700 uppercase tracking-wider">
                  Why Choose Us
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
                Your Offshore Centre in India,{" "}
                <span className="text-brand-600">Without the Complexity</span>
              </h2>
              <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
                We act as your boots-on-the-ground partner — handling
                recruitment, infrastructure, compliance and day-to-day team
                management so you can focus entirely on output and growth.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {[
                {
                  stat: "60%",
                  label: "Cost savings",
                  sub: "vs onshore equivalent hiring",
                },
                {
                  stat: "4–6 wks",
                  label: "Team build time",
                  sub: "From brief to deployed team",
                },
                {
                  stat: "100%",
                  label: "Compliance covered",
                  sub: "Payroll, statutory & HR admin",
                },
                {
                  stat: "Your TZ",
                  label: "Timezone aligned",
                  sub: "Teams work your business hours",
                },
              ].map(({ stat, label, sub }) => (
                <div
                  key={label}
                  className="bg-white rounded-2xl border border-slate-200 p-6 text-center hover:border-brand-300 hover:shadow-md transition-all"
                >
                  <p className="text-3xl font-extrabold text-brand-600">
                    {stat}
                  </p>
                  <p className="mt-1 font-bold text-slate-900 text-sm">
                    {label}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{sub}</p>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-brand-600 text-white rounded-full px-7 py-3.5 text-sm font-semibold hover:bg-brand-700 transition-colors"
              >
                Start building your offshore team{" "}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 3 — 4-Step Process  |  Section 3 image
          (offshore uses centred timeline layout — no third image)
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          {isOffshore ? (
            /* Offshore: centred timeline, no image */
            <div className="max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-brand-50 border border-brand-200 rounded-full px-4 py-1.5 mb-5">
                <span className="w-2 h-2 bg-brand-600 rounded-full" />
                <span className="text-xs font-bold text-brand-700 uppercase tracking-wider">
                  How It Works
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-10">
                Our Proven{" "}
                <span className="text-brand-600">4-Step Process</span>
              </h2>
              <div className="relative">
                <div className="absolute left-[22px] top-0 bottom-0 w-0.5 bg-brand-100" />
                <div className="space-y-6">
                  {service.process.map((p, i) => (
                    <div key={p.title} className="flex gap-6 relative">
                      <div className="w-11 h-11 rounded-xl bg-brand-600 text-white font-extrabold text-sm grid place-items-center shrink-0 relative z-10 shadow-md">
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <div className="flex-1 p-5 rounded-2xl bg-gradient-to-r from-brand-50 to-white border border-brand-100 hover:border-brand-300 hover:shadow-md transition-all">
                        <p className="font-bold text-slate-900">{p.title}</p>
                        <p className="text-sm text-slate-600 mt-0.5">
                          {p.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* All other services: steps left, image right */
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left — steps */}
              <div>
                <div className="inline-flex items-center gap-2 bg-brand-50 border border-brand-200 rounded-full px-4 py-1.5 mb-5">
                  <span className="w-2 h-2 bg-brand-600 rounded-full" />
                  <span className="text-xs font-bold text-brand-700 uppercase tracking-wider">
                    How It Works
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-8">
                  Our Proven{" "}
                  <span className="text-brand-600">4-Step Process</span>
                </h2>
                <div className="space-y-4">
                  {service.process.map((p, i) => (
                    <div
                      key={p.title}
                      className="flex gap-5 p-5 rounded-2xl bg-gradient-to-r from-brand-50 to-white border border-brand-100 hover:border-brand-300 hover:shadow-md transition-all"
                    >
                      <div className="w-11 h-11 rounded-xl bg-brand-600 text-white font-extrabold text-sm grid place-items-center shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{p.title}</p>
                        <p className="text-sm text-slate-600 mt-0.5">
                          {p.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right — Section 3 image */}
              {imgs?.s3 ? (
                slug === "hire-train-deploy" ? (
                  /* HTD Image 3 is portrait — render naturally with h-auto */
                  <div className="relative">
                    <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-100 rounded-3xl -z-10" />
                    <div className="relative w-full max-w-xs mx-auto lg:max-w-sm rounded-3xl overflow-hidden shadow-2xl">
                      <Image
                        src={imgs.s3.src}
                        alt={imgs.s3.alt}
                        width={420}
                        height={560}
                        className="w-full h-auto block"
                      />
                      <div className="absolute bottom-5 right-5 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg">
                        <p className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                          {imgs.s3.badge.title}
                        </p>
                        <p className="text-sm text-slate-700 mt-0.5">
                          {imgs.s3.badge.sub}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* All other s3 images — landscape/square via aspect ratio
                     FIX: same overflow-visible pattern so the badge is never clipped */
                  <div className="relative rounded-3xl overflow-visible shadow-2xl">
                    <div
                      className={`relative w-full overflow-hidden rounded-3xl ${imgs.s3.aspect}`}
                    >
                      <Image
                        src={imgs.s3.src}
                        alt={imgs.s3.alt}
                        fill
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="absolute bottom-5 right-5 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg">
                      <p className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                        {imgs.s3.badge.title}
                      </p>
                      <p className="text-sm text-slate-700 mt-0.5">
                        {imgs.s3.badge.sub}
                      </p>
                    </div>
                  </div>
                )
              ) : null}
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 4 — CTA banner  +  Other Services sidebar (all 4 services)
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-3 gap-8">
          {/* CTA */}
          <div className="lg:col-span-2 rounded-3xl bg-brand-900 text-white p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-extrabold mb-2">{cta.heading}</h3>
              <p className="text-brand-200 text-sm max-w-sm">{cta.sub}</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 shrink-0 rounded-full bg-white text-brand-900 px-7 py-3.5 text-sm font-bold hover:bg-brand-50 transition-colors"
            >
              {cta.btn} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Other services */}
          <div className="rounded-3xl bg-white border border-slate-200 p-6">
            <h3 className="font-bold text-slate-900 mb-4">Other Services</h3>
            <ul className="space-y-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/services/${o.slug}`}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all group"
                  >
                    <span className="w-8 h-8 rounded-lg bg-brand-50 grid place-items-center shrink-0 group-hover:bg-brand-100 transition-colors">
                      <o.icon className="w-4 h-4 text-brand-600" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-800 group-hover:text-brand-700">
                        {o.title}
                      </p>
                      <p className="text-xs text-slate-500 line-clamp-1">
                        {o.short}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
