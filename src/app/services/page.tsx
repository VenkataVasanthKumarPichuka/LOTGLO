import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { SERVICES } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore our five core services — Integrated Facility Management, IT & Software Services, AI & Automation Solutions, GCC Services, and Business Consulting.",
  openGraph: {
    title: "Our Services | LOTGLO SOFTWARE (OPC) PRIVATE LIMITED",
    description:
      "Integrated Facility Management, IT & Software, AI & Automation, GCC Services, and Business Consulting — all under one roof.",
    url: "https://lotgloglobaltech.in/services",
  },
  alternates: { canonical: "https://lotgloglobaltech.in/services" },
};

export default function ServicesIndex() {
  return (
    <div>
      <PageHero
        title="Our Services"
        subtitle="Five integrated solutions to streamline operations, adopt AI and build global delivery capability."
        crumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}
      />
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6 grid md:grid-cols-2 gap-6">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group p-7 rounded-2xl bg-white border border-slate-200 hover:border-brand-300 hover:shadow-xl transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-700 grid place-items-center group-hover:bg-brand-600 group-hover:text-white transition-colors">
                <s.icon className="w-6 h-6" />
              </div>
              <h2 className="mt-5 text-lg font-bold text-slate-900">
                {s.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{s.short}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 group-hover:gap-2 transition-all">
                Learn more <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
