import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Target, Eye, Heart, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about LotGlo Software (OPC) Private Ltd. — our mission, vision and the values that drive our AI automation, GCC and facility management services.",
  openGraph: {
    title: "About Us | LotGlo Software (OPC) Private Ltd.",
    description:
      "Learn about LotGlo Software (OPC) Private Ltd. — our mission, vision and the values that drive our AI automation, GCC and facility management services.",
    url: "https://lotusglobaltech.in/about",
  },
  alternates: { canonical: "https://lotusglobaltech.in/about" },
};

export default function About() {
  return (
    <div>
      <PageHero
        title="LotGlo Software (OPC) Private Ltd."
        subtitle="Your end-to-end partner for AI automation, Global Capability Centers and intelligent facility management."
        crumbs={[{ label: "Home", to: "/" }, { label: "About" }]}
      />

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 1 — Who We Are  |  About1 image (students on laptops)
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left — text */}
            <div>
              <div className="inline-flex items-center gap-2 bg-brand-50 border border-brand-200 rounded-full px-4 py-1.5 mb-5">
                <span className="w-2 h-2 bg-brand-600 rounded-full" />
                <span className="text-xs font-bold text-brand-700 uppercase tracking-wider">
                  Who We Are
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-5">
                Smart Operations.{" "}
                <span className="text-brand-600">Global Delivery.</span>
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                LotGlo Software (OPC) Private Ltd. is a next-generation
                operations and technology firm with over 19 years of experience.
                We combine deep industry knowledge with AI-driven solutions and
                Global Capability Center expertise to help organisations build
                resilient, future-ready operations.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                From integrated facility management and AI automation to
                full-cycle GCC setup and IT services, we deliver the entire
                spectrum of operational transformation under one trusted
                partnership.
              </p>
              <ul className="space-y-3">
                {[
                  "Pan-India facility management and operations across sectors",
                  "AI and automation solutions that deliver measurable ROI",
                  "End-to-end GCC setup — from strategy to day-to-day operations",
                  "Compliance-first engagements with transparent, outcome-driven SLAs",
                ].map((b) => (
                  <li key={b} className="flex gap-3 text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-brand-600 mt-0.5 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right — About1 image */}
            <div className="relative">
              <div className="absolute -bottom-6 -right-6 w-56 h-56 bg-brand-100 rounded-3xl -z-10" />
              {/*
                FIX: On screens narrower than 375px the absolute badge overlaps
                the image text. We switch to overflow-visible on the wrapper so
                the badge can reflow, then make the badge position:static so it
                sits below the image instead of floating over it.
              */}
              <div className="relative rounded-3xl max-[374px]:overflow-visible overflow-hidden shadow-2xl">
                <div className="relative w-full aspect-[4/3]">
                  <Image
                    src="/Lotglo-About1.jpg"
                    alt="Students focused on their laptops in a modern learning environment, representing the talent LotGlo Software (OPC) Private Ltd. develops and places"
                    fill
                    className="object-cover object-center"
                    priority
                  />
                </div>
                <div className="absolute bottom-5 left-5 max-[374px]:static max-[374px]:mt-3 max-[374px]:mx-0 max-[374px]:rounded-xl bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg">
                  <p className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                    Talent First
                  </p>
                  <p className="text-sm text-slate-700 mt-0.5">
                    Developing the next generation of professionals
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 2 — Mission / Vision / Values  |  About2 image (trio laughing)
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left — About2 image */}
            <div className="relative order-2 lg:order-1">
              <div className="absolute -top-6 -left-6 w-48 h-48 bg-brand-100 rounded-3xl -z-10" />
              {/*
                FIX: Same treatment — overflow-visible wrapper, static badge
                on very narrow screens so the blue pill doesn't clip or overlap.
              */}
              <div className="relative rounded-3xl max-[374px]:overflow-visible overflow-hidden shadow-2xl">
                <div className="relative w-full aspect-[4/3]">
                  <Image
                    src="/Lotglo-About2.jpg"
                    alt="Three colleagues laughing together at a laptop, embodying the collaborative and energetic culture at LotGlo Software (OPC) Private Ltd."
                    fill
                    className="object-cover object-center"
                  />
                </div>
                <div className="absolute top-5 right-5 max-[374px]:static max-[374px]:mt-3 max-[374px]:text-left max-[374px]:rounded-xl bg-brand-600 text-white rounded-xl px-3 py-2 shadow-lg text-center">
                  <p className="text-xs font-bold uppercase tracking-wider">
                    Culture
                  </p>
                  <p className="text-2xl font-extrabold leading-none mt-1">
                    People
                  </p>
                  <p className="text-xs opacity-80 mt-0.5">always first</p>
                </div>
              </div>
            </div>

            {/* Right — 2×2 cards */}
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 bg-brand-50 border border-brand-200 rounded-full px-4 py-1.5 mb-5">
                <span className="w-2 h-2 bg-brand-600 rounded-full" />
                <span className="text-xs font-bold text-brand-700 uppercase tracking-wider">
                  Our Foundation
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-8">
                Built on Purpose,{" "}
                <span className="text-brand-600">Guided by Values</span>
              </h2>
              <div className="grid grid-cols-2 gap-5">
                {[
                  {
                    Icon: Target,
                    title: "Our Mission",
                    desc: "Empower businesses through AI-driven operations, world-class GCC delivery and intelligent facility management.",
                  },
                  {
                    Icon: Eye,
                    title: "Our Vision",
                    desc: "To be the most trusted transformation and global delivery partner for ambitious enterprises worldwide.",
                  },
                  {
                    Icon: Heart,
                    title: "Our Values",
                    desc: "Integrity, innovation, ownership and customer-centricity in every interaction.",
                  },
                  {
                    Icon: CheckCircle2,
                    title: "Our Promise",
                    desc: "Quality outcomes delivered on time — every single engagement.",
                  },
                ].map(({ Icon, title, desc }) => (
                  <div
                    key={title}
                    className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-brand-300 hover:shadow-lg transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 grid place-items-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="mt-4 font-bold text-slate-900">{title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 3 — Our Approach  |  About3 image (real classroom session)
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left — steps */}
            <div>
              <div className="inline-flex items-center gap-2 bg-brand-50 border border-brand-200 rounded-full px-4 py-1.5 mb-5">
                <span className="w-2 h-2 bg-brand-600 rounded-full" />
                <span className="text-xs font-bold text-brand-700 uppercase tracking-wider">
                  Our Approach
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-8">
                A Proven{" "}
                <span className="text-brand-600">4-Step Methodology</span>
              </h2>

              <div className="relative">
                <div className="absolute left-[22px] top-0 bottom-0 w-0.5 bg-brand-100" />
                <div className="space-y-5">
                  {[
                    {
                      n: "01",
                      t: "Discover",
                      d: "Deep dive into your business, role and culture context.",
                    },
                    {
                      n: "02",
                      t: "Design",
                      d: "Co-create the most efficient hiring or delivery model.",
                    },
                    {
                      n: "03",
                      t: "Deliver",
                      d: "Execute with measurable SLAs and weekly governance.",
                    },
                    {
                      n: "04",
                      t: "Sustain",
                      d: "Continuously improve quality, time and cost outcomes.",
                    },
                  ].map((s) => (
                    <div key={s.n} className="flex gap-5 relative">
                      <div className="w-11 h-11 rounded-xl bg-brand-600 text-white font-extrabold text-sm grid place-items-center shrink-0 relative z-10 shadow-md">
                        {s.n}
                      </div>
                      <div className="flex-1 p-5 rounded-2xl bg-gradient-to-r from-brand-50 to-white border border-brand-100 hover:border-brand-300 hover:shadow-md transition-all">
                        <p className="font-bold text-slate-900">{s.t}</p>
                        <p className="text-sm text-slate-600 mt-0.5">{s.d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — About3 image (real Lotglo training room) */}
            <div className="relative">
              <div className="absolute -bottom-6 -right-6 w-56 h-56 bg-brand-100 rounded-3xl -z-10" />
              {/*
                FIX: Same pattern — badge goes static below the image on
                screens narrower than 375px to prevent text overlap.
              */}
              <div className="relative rounded-3xl max-[374px]:overflow-visible overflow-hidden shadow-2xl">
                <div className="relative w-full aspect-[4/3]">
                  <Image
                    src="/Lotglo-About3.jpg"
                    alt="A LotGlo Software (OPC) Private Ltd. trainer leading a live session at the Industry-Academia Collaboration Centre, with engaged students taking notes"
                    fill
                    className="object-cover object-center"
                  />
                </div>
                <div className="absolute bottom-5 left-5 max-[374px]:static max-[374px]:mt-3 max-[374px]:mx-0 max-[374px]:rounded-xl bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg">
                  <p className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                    Industry-Academia
                  </p>
                  <p className="text-sm text-slate-700 mt-0.5">
                    Real sessions, real outcomes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          SECTION 4 — CTA Banner
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="py-16 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-3xl bg-brand-900 text-white p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-extrabold mb-2">
                Ready to build your team?
              </h3>
              <p className="text-brand-200 text-sm max-w-sm">
                Our specialists respond within one business day with a tailored
                plan built around your needs.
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
