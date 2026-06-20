import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; to?: string };

export default function PageHero({
  title,
  subtitle,
  crumbs,
}: {
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden text-white" style={{ background: "linear-gradient(135deg, #0B6E99 0%, #0D4F72 45%, #062A42 100%)" }}>
      <div className="absolute -top-24 -left-20 w-80 h-80 rounded-full blur-3xl animate-blob animate-drift" style={{ backgroundColor: "rgba(255,255,255,0.12)" }} />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full blur-3xl animate-blob animate-drift" style={{ backgroundColor: "rgba(11,110,153,0.18)" }} />
      <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-24">
        {crumbs && (
          <nav
            aria-label="Breadcrumb"
            className="text-sm flex items-center gap-1 mb-4 flex-wrap" style={{ color: "rgba(255,255,255,0.8)" }}
          >
            {crumbs.map((c, i) => (
              <span key={i} className="inline-flex items-center gap-1">
                {c.to ? (
                  <Link href={c.to} className="hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-white">{c.label}</span>
                )}
                {i < crumbs.length - 1 && <ChevronRight className="w-3 h-3" />}
              </span>
            ))}
          </nav>
        )}
        <h1 className="text-3xl md:text-5xl font-extrabold max-w-3xl animate-fade-up">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 text-base md:text-lg max-w-2xl animate-fade-up" style={{ color: "rgba(255,255,255,0.88)" }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
