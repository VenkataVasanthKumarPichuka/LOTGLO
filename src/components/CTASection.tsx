import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection({
  title = "Ready to build your dream team?",
  subtitle = "Let's talk about your hiring goals and design a custom staffing model for your business.",
  primaryLabel = "Get in touch",
  primaryTo = "/contact",
}: {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryTo?: string;
}) {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div
          className="relative overflow-hidden rounded-3xl p-10 md:p-14"
          style={{
            background: "linear-gradient(135deg, #0B6E99 0%, #0D4F72 100%)",
            border: "1px solid rgba(11,110,153,0.18)",
          }}
        >
          {/* Decorative glow */}
          <div
            className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl animate-drift"
            style={{ backgroundColor: "rgba(11,110,153,0.15)" }}
          />

          <div className="relative grid md:grid-cols-3 items-center gap-6">
            <div className="md:col-span-2">
              <h3
                className="text-2xl md:text-3xl font-bold"
                style={{ color: "#FFFFFF" }}
              >
                {title}
              </h3>
              <p className="mt-3" style={{ color: "#E8F5FF" }}>
                {subtitle}
              </p>
            </div>
            <div className="md:text-right">
              <Link
                href={primaryTo}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition-colors"
                style={{ backgroundColor: "#0B6E99", color: "#FFFFFF" }}
                onMouseEnter={(e) =>
                  ((
                    e.currentTarget as HTMLAnchorElement
                  ).style.backgroundColor = "#0D4F72")
                }
                onMouseLeave={(e) =>
                  ((
                    e.currentTarget as HTMLAnchorElement
                  ).style.backgroundColor = "#0B6E99")
                }
              >
                {primaryLabel} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
