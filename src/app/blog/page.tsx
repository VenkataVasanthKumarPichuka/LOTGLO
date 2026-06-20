import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "HR, staffing and IT insights from the team at LOTGLO SOFTWARE (OPC) PRIVATE LIMITED.",
  openGraph: {
    title: "Blog & Insights | LOTGLO SOFTWARE (OPC) PRIVATE LIMITED",
    description:
      "HR, staffing and IT insights from the team at LOTGLO SOFTWARE (OPC) PRIVATE LIMITED.",
    url: "https://lotgloglobaltech.in/blog",
  },
  alternates: { canonical: "https://lotgloglobaltech.in/blog" },
};

const posts = [
  {
    title: "How Hire-Train-Deploy is solving the niche-skill crunch in 2026",
    date: "Jan 12, 2026",
    cat: "Talent",
  },
  {
    title: "RPO vs in-house recruiting: a complete cost & quality comparison",
    date: "Dec 28, 2025",
    cat: "RPO",
  },
  {
    title: "Building a compliant offshore engineering team in India",
    date: "Dec 15, 2025",
    cat: "Offshore",
  },
  {
    title: "5 metrics every modern TA leader should track",
    date: "Nov 30, 2025",
    cat: "Talent",
  },
  {
    title: "Statutory compliance changes you cannot miss this quarter",
    date: "Nov 12, 2025",
    cat: "Compliance",
  },
  {
    title: "Why payroll outsourcing is now a strategic priority",
    date: "Oct 28, 2025",
    cat: "Payroll",
  },
];

export default function Blog() {
  return (
    <div>
      <PageHero
        title="Insights & Resources"
        subtitle="Practical perspectives on staffing, HR transformation and the future of work."
        crumbs={[{ label: "Home", to: "/" }, { label: "Blog" }]}
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p) => (
            <article
              key={p.title}
              className="rounded-2xl bg-white border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow group"
            >
              <div className="aspect-[16/10] bg-gradient-to-br from-brand-200 via-brand-100 to-accent-500/30 grid place-items-center text-brand-800 font-bold text-xl">
                {p.cat}
              </div>
              <div className="p-6">
                <div className="text-xs text-slate-500 inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> {p.date}
                </div>
                <h2 className="mt-2 font-bold text-slate-900 group-hover:text-brand-700">
                  {p.title}
                </h2>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-brand-700 group-hover:gap-2 transition-all"
                >
                  Read more <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
