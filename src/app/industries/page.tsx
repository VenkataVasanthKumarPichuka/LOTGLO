import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { INDUSTRIES } from "@/data/site";

export const metadata: Metadata = {
  title: "Industry Solutions",
  description:
    "AI, GCC and Facility Management solutions tailored for Banking & Finance, Healthcare, Hospitality, Education & EdTech, and Manufacturing.",
  openGraph: {
    title: "Industry Solutions | LOTGLO SOFTWARE (OPC) PRIVATE LIMITED",
    description:
      "Domain-specific AI, GCC and operations solutions across Banking, Healthcare, Hospitality, EdTech and Manufacturing.",
    url: "https://lotgloglobaltech.in/industries",
  },
  alternates: { canonical: "https://lotgloglobaltech.in/industries" },
};

export default function IndustriesIndex() {
  return (
    <div>
      <PageHero
        title="Industry Solutions"
        subtitle="AI-driven operations, GCC delivery and facility management — tailored for every sector you operate in."
        crumbs={[{ label: "Home", to: "/" }, { label: "Industries" }]}
      />

      {/* FEATURE STRIP */}
      <section className="py-16 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <div className="relative w-full aspect-[4/3]">
                <Image
                  src="/Lotglo-Industry1.jpg"
                  alt="Cross-industry teams delivering AI and operations solutions"
                  fill
                  className="object-cover object-center"
                  priority
                />
              </div>
              <div className="absolute bottom-5 left-5 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg">
                <p className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                  Domain Expertise
                </p>
                <p className="text-sm text-slate-700 mt-0.5">
                  Solutions built around your industry
                </p>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <div className="relative w-full aspect-[4/3]">
                <Image
                  src="/Lotglo-Industry2.jpg"
                  alt="Leadership teams reviewing AI and GCC strategy"
                  fill
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute bottom-5 right-5 bg-brand-600 text-white rounded-2xl px-4 py-3 shadow-lg text-center">
                <p className="text-xs font-bold uppercase tracking-wider">
                  Industries Served
                </p>
                <p className="text-2xl font-extrabold leading-none mt-1">
                  {INDUSTRIES.length}+
                </p>
                <p className="text-xs opacity-80 mt-0.5">Sectors covered</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRY CARDS GRID */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-brand-50 border border-brand-200 rounded-full px-4 py-1.5 mb-4">
              <span className="w-2 h-2 bg-brand-600 rounded-full" />
              <span className="text-xs font-bold text-brand-700 uppercase tracking-wider">
                Our Sectors
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
              Specialised Solutions for{" "}
              <span className="text-brand-600">Every Industry</span>
            </h2>
            <p className="mt-3 text-slate-500 max-w-xl mx-auto text-sm">
              We go deep — not wide. AI automation, GCC delivery and facility
              management adapted to the unique challenges of each vertical.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {INDUSTRIES.map((i) => (
              <Link
                key={i.slug}
                href={`/industries/${i.slug}`}
                className="group p-7 rounded-2xl bg-white border border-slate-200 hover:border-brand-300 hover:shadow-xl transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-white grid place-items-center">
                  <i.icon className="w-6 h-6" />
                </div>
                <h2 className="mt-5 text-lg font-bold text-slate-900">
                  {i.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600">{i.short}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 group-hover:gap-2 transition-all">
                  Explore <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-16 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-3xl bg-brand-900 text-white p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-extrabold mb-2">
                Don&apos;t see your industry?
              </h3>
              <p className="text-brand-200 text-sm max-w-sm">
                We work across many more sectors. Talk to our team and
                we&apos;ll tailor an AI, GCC or facility solution for your
                specific needs.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 shrink-0 rounded-full bg-white text-brand-900 px-7 py-3.5 text-sm font-bold hover:bg-brand-50 transition-colors"
            >
              Get in touch <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
