import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, AlertTriangle, Lightbulb } from "lucide-react";
import PageHero from "@/components/PageHero";
import { INDUSTRIES } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  if (!ind) return {};
  return {
    title: ind.title,
    description: ind.short,
    keywords: `${ind.title} staffing, ${ind.title} hiring, ${ind.title} workforce solutions India`,
    openGraph: {
      title: `${ind.title} | LOTGLO SOFTWARE (OPC) PRIVATE LIMITED`,
      description: ind.short,
      url: `https://lotgloglobaltech.in/industries/${slug}`,
    },
    alternates: { canonical: `https://lotgloglobaltech.in/industries/${slug}` },
  };
}

// ─── Per-industry image config ────────────────────────────────────────────────
const INDUSTRY_IMAGES: Record<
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
  }
> = {
  // Banking & Finance — try both common slug forms
  "banking-finance": {
    s1: {
      src: "/Lotglo-Banking_Financing2.jpg",
      alt: "A robotic hand interacting with a digital fintech banking interface showing financial icons and data",
      aspect: "aspect-video",
      badge: {
        title: "FinTech Ready",
        sub: "Specialists across banking & finance",
      },
    },
    s2: {
      src: "/Lotglo-Banking_Financing1.jpg",
      alt: "A hand holding a city skyline, symbolising ambitious real-estate and financial investment",
      portrait: false,
      badge: { title: "Assets Under", stat: "₹Bn+", sub: "Expertise managed" },
    },
  },
  "banking-and-finance": {
    s1: {
      src: "/Lotglo-Banking_Financing2.jpg",
      alt: "A robotic hand interacting with a digital fintech banking interface showing financial icons and data",
      aspect: "aspect-video",
      badge: {
        title: "FinTech Ready",
        sub: "Specialists across banking & finance",
      },
    },
    s2: {
      src: "/Lotglo-Banking_Financing1.jpg",
      alt: "A hand holding a city skyline, symbolising ambitious real-estate and financial investment",
      portrait: false,
      badge: { title: "Assets Under", stat: "₹Bn+", sub: "Expertise managed" },
    },
  },

  // Education & EdTech — try all common slug forms
  edtech: {
    s1: {
      src: "/Lotglo-Edtech.jpg",
      alt: "A confident professional presenting data-driven insights to an engaged boardroom team",
      aspect: "aspect-[4/3]",
      badge: {
        title: "Learning Leaders",
        sub: "EdTech talent, precisely matched",
      },
    },
  },
  "education-edtech": {
    s1: {
      src: "/Lotglo-Edtech.jpg",
      alt: "A confident professional presenting data-driven insights to an engaged boardroom team",
      aspect: "aspect-[4/3]",
      badge: {
        title: "Learning Leaders",
        sub: "EdTech talent, precisely matched",
      },
    },
  },
  "education-and-edtech": {
    s1: {
      src: "/Lotglo-Edtech.jpg",
      alt: "A confident professional presenting data-driven insights to an engaged boardroom team",
      aspect: "aspect-[4/3]",
      badge: {
        title: "Learning Leaders",
        sub: "EdTech talent, precisely matched",
      },
    },
  },
  education: {
    s1: {
      src: "/Lotglo-Edtech.jpg",
      alt: "A confident professional presenting data-driven insights to an engaged boardroom team",
      aspect: "aspect-[4/3]",
      badge: {
        title: "Learning Leaders",
        sub: "EdTech talent, precisely matched",
      },
    },
  },

  // Hospitality
  hospitality: {
    s1: {
      src: "/Lotglo-Hospitality.jpg",
      alt: "Business professionals shaking hands in front of a glowing world map, representing global hospitality partnerships",
      aspect: "aspect-[4/3]",
      badge: {
        title: "Global Reach",
        sub: "Hospitality talent across regions",
      },
    },
  },
  healthcare: {
    s1: {
      src: "/Lotglo-Healthcare.jpg",
      alt: "A multidisciplinary healthcare team analysing holographic data and global health metrics together",
      aspect: "aspect-[4/3]",
      badge: {
        title: "Clinical Expertise",
        sub: "Vetted healthcare professionals",
      },
    },
  },
  "healthcare-life-sciences": {
    s1: {
      src: "/Lotglo-Healthcare.jpg",
      alt: "A multidisciplinary healthcare team analysing holographic data and global health metrics together",
      aspect: "aspect-[4/3]",
      badge: {
        title: "Clinical Expertise",
        sub: "Vetted healthcare professionals",
      },
    },
  },
  "hospitality-travel": {
    s1: {
      src: "/Lotglo-Hospitality.jpg",
      alt: "Business professionals shaking hands in front of a glowing world map, representing global hospitality partnerships",
      aspect: "aspect-[4/3]",
      badge: {
        title: "Global Reach",
        sub: "Hospitality talent across regions",
      },
    },
  },
  "banking-financing": {
    s1: {
      src: "/Lotglo-Banking_Financing2.jpg",
      alt: "A robotic hand interacting with a digital fintech banking interface showing financial icons and data",
      aspect: "aspect-video",
      badge: {
        title: "FinTech Ready",
        sub: "Specialists across banking & finance",
      },
    },
    s2: {
      src: "/Lotglo-Banking_Financing1.jpg",
      alt: "A hand holding a city skyline, symbolising ambitious real-estate and financial investment",
      portrait: false,
      badge: { title: "Assets Under", stat: "₹Bn+", sub: "Expertise managed" },
    },
  },
};

export default async function IndustryDetail({ params }: Props) {
  const { slug } = await params;
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  if (!ind) notFound();

  const Icon = ind.icon;
  const others = INDUSTRIES.filter((i) => i.slug !== ind.slug).slice(0, 4);
  const imgs = INDUSTRY_IMAGES[slug];

  return (
    <div>
      <PageHero
        title={`${ind.title} Solutions`}
        subtitle={ind.intro}
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Industries", to: "/industries" },
          { label: ind.title },
        ]}
      />

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 1 — Intro + Challenges / Solutions  |  Hero Image
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left — title, intro, challenges & solutions */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 text-white grid place-items-center shrink-0">
                  <Icon className="w-7 h-7" />
                </span>
                <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">
                  {ind.title}
                </h1>
              </div>

              <p className="text-slate-600 leading-relaxed mb-8">{ind.intro}</p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="rounded-2xl bg-white border border-slate-200 p-6">
                  <div className="flex items-center gap-3 text-amber-600 mb-3">
                    <AlertTriangle className="w-5 h-5" />
                    <h2 className="font-bold text-slate-900">
                      Industry Challenges
                    </h2>
                  </div>
                  <ul className="space-y-2 text-sm text-slate-700 list-disc list-inside">
                    {ind.challenges.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-brand-50 border border-brand-100 p-6">
                  <div className="flex items-center gap-3 text-brand-700 mb-3">
                    <Lightbulb className="w-5 h-5" />
                    <h2 className="font-bold text-slate-900">Our Solutions</h2>
                  </div>
                  <ul className="space-y-2 text-sm text-slate-700 list-disc list-inside">
                    {ind.solutions.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right — Section 1 image
                FIX: overflow-visible on outer wrapper so the absolute badge
                is never clipped. overflow-hidden is scoped to the inner
                image div only, keeping rounded corners on the photo. */}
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
                {/* Mobile: static block below image. lg+: absolute over image */}
                <div className="mt-3 lg:mt-0 lg:absolute lg:bottom-5 lg:left-5 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg">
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
          SECTION 2 — Second image (banking only) + CTA sidebar
      ══════════════════════════════════════════════════════════════════════ */}
      {imgs?.s2 ? (
        <section className="py-20 bg-slate-50">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid lg:grid-cols-3 gap-8 items-start">
              {/* Image — spans 2 cols
                  FIX: Badge moved OUTSIDE the overflow-hidden image container
                  so it never overlaps the image content. Renders below as
                  a normal flow element. */}
              <div className="lg:col-span-2 relative">
                <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-brand-100 rounded-3xl -z-10" />
                <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl">
                  {imgs.s2.portrait ? (
                    <Image
                      src={imgs.s2.src}
                      alt={imgs.s2.alt}
                      width={800}
                      height={600}
                      className="w-full h-auto block"
                    />
                  ) : (
                    <div className="relative w-full aspect-video">
                      <Image
                        src={imgs.s2.src}
                        alt={imgs.s2.alt}
                        fill
                        className="object-cover object-center"
                      />
                    </div>
                  )}
                  {/* Badge removed from inside overflow-hidden ↑ */}
                </div>

                {/* Badge now sits below the image — never overlaps photo content */}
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

              {/* Sidebar CTA */}
              <aside className="space-y-5">
                <div className="rounded-2xl bg-brand-900 text-white p-6">
                  <h3 className="font-bold text-lg">
                    Looking for {ind.title} talent?
                  </h3>
                  <p className="mt-2 text-sm text-brand-100">
                    Tell us what you&apos;re hiring for — we&apos;ll send a
                    custom shortlist.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 mt-5 rounded-full bg-white text-brand-800 px-5 py-2.5 text-sm font-semibold hover:bg-brand-50 transition-colors"
                  >
                    Get started <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="rounded-2xl bg-white border border-slate-200 p-6">
                  <h3 className="font-bold text-slate-900">Other industries</h3>
                  <ul className="mt-3 space-y-2">
                    {others.map((o) => (
                      <li key={o.slug}>
                        <Link
                          href={`/industries/${o.slug}`}
                          className="text-sm text-slate-700 hover:text-brand-700 inline-flex items-center gap-2"
                        >
                          <o.icon className="w-4 h-4 text-brand-600" />{" "}
                          {o.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>
      ) : (
        /* ══════════════════════════════════════════════════════════════════
            SECTION 2 (no second image) — CTA + other industries sidebar
        ══════════════════════════════════════════════════════════════════ */
        <section className="py-20 bg-slate-50">
          <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-3 gap-8">
            {/* CTA */}
            <div className="lg:col-span-2 rounded-3xl bg-brand-900 text-white p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div>
                <h3 className="text-2xl font-extrabold mb-2">
                  Looking for {ind.title} talent?
                </h3>
                <p className="text-brand-200 text-sm max-w-sm">
                  Tell us what you&apos;re hiring for — our specialists respond
                  within one business day with a tailored shortlist.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 shrink-0 rounded-full bg-white text-brand-900 px-7 py-3.5 text-sm font-bold hover:bg-brand-50 transition-colors"
              >
                Get started <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Other industries */}
            <div className="rounded-3xl bg-white border border-slate-200 p-6">
              <h3 className="font-bold text-slate-900 mb-4">
                Other industries
              </h3>
              <ul className="space-y-2">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link
                      href={`/industries/${o.slug}`}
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
      )}
    </div>
  );
}
