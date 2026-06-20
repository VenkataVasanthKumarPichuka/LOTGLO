import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Globe2,
  Users,
  Award,
  Quote,
  ChevronRight,
  TrendingUp,
  Clock,
  Shield,
  Star,
  MapPin,
  Phone,
  Mail,
  Zap,
  Target,
  BrainCircuit,
  Building2,
} from "lucide-react";
import { SERVICES, INDUSTRIES } from "@/data/site";

export const metadata: Metadata = {
  title: "Smart Facilities. Intelligent Systems. Global Operations.",
  description:
    "LOTGLO SOFTWARE (OPC) PRIVATE LIMITED helps businesses streamline operations, adopt AI-driven solutions, and build scalable Global Capability Centers in India.",
  keywords:
    "AI automation India, GCC setup India, facility management, IT services, business consulting, global capability center",
  openGraph: {
    title: "LOTGLO SOFTWARE (OPC) PRIVATE LIMITED | AI, GCC & Facility Management",
    description:
      "Smart Facilities. Intelligent Systems. Global Operations. End-to-end solutions for modern businesses.",
    url: "https://lotusglobaltech.in",
  },
  alternates: { canonical: "https://lotusglobaltech.in" },
};

const heroStats = [
  { value: "500+", label: "Clients Served", icon: Users },
  { value: "30–50%", label: "Cost Reduction", icon: TrendingUp },
  { value: "98%", label: "Client Retention", icon: Star },
  { value: "48h", label: "Avg. Deploy Time", icon: Clock },
];

const industriesFocused = [
  "Banking & Finance",
  "Healthcare",
  "IT & Tech",
  "Manufacturing",
  "Hospitality",
  "EdTech",
];

const trustedBy = [
  "HDFC Bank",
  "Apollo Hospitals",
  "Infosys",
  "Shoppers Stop",
  "Tata Motors",
  "OYO",
];

const why = [
  {
    Icon: Award,
    title: "End-to-End Solutions",
    desc: "Facility management, technology, AI and GCC — all under one roof.",
    stat: "5 Services",
  },
  {
    Icon: Globe2,
    title: "India Advantage Expertise",
    desc: "Deep knowledge of India's talent ecosystem, regulations and infrastructure.",
    stat: "Pan-India",
  },
  {
    Icon: TrendingUp,
    title: "Scalable & Cost-Efficient",
    desc: "Models designed to scale with your business while keeping costs optimized.",
    stat: "30–50% Savings",
  },
  {
    Icon: Shield,
    title: "100% Compliant",
    desc: "Full statutory, legal and labour law compliance built into every engagement.",
    stat: "Zero Penalties",
  },
  {
    Icon: Zap,
    title: "Technology-Driven Execution",
    desc: "AI and automation are embedded into operations from day one.",
    stat: "AI-First",
  },
  {
    Icon: Target,
    title: "Transformation Partner",
    desc: "Not just a service company — your long-term global delivery partner.",
    stat: "98% Retention",
  },
];

const testimonials = [
  {
    name: "Amit Sharma",
    role: "VP, Operations",
    company: "Leading Banking Firm",
    quote:
      "LOTGLO SOFTWARE (OPC) PRIVATE LIMITED helped us automate our back-office operations with AI — the efficiency gains were immediate and the GCC setup was seamless.",
    initial: "AS",
    rating: 5,
  },
  {
    name: "Sophia Fernandez",
    role: "Director of Operations",
    company: "Healthcare Solutions Provider",
    quote:
      "Their GCC services gave us a world-class offshore team in India at a fraction of the cost. The operations support has been consistently outstanding.",
    initial: "SF",
    rating: 5,
  },
  {
    name: "Ravi Kapoor",
    role: "General Manager, Facilities",
    company: "Luxury Hotels Group",
    quote:
      "Their integrated facility management transformed our property operations. Combined with AI tools, we significantly improved the guest experience.",
    initial: "RK",
    rating: 5,
  },
  {
    name: "Meera Nair",
    role: "Head of Product",
    company: "EdTech Company",
    quote:
      "The AI chatbot and automation solutions reduced our support load by 60%. Their consulting team truly understands our business needs.",
    initial: "MN",
    rating: 5,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discover",
    desc: "We assess your goals, challenges, and current operational state within 24 hours.",
  },
  {
    step: "02",
    title: "Design",
    desc: "Co-create a tailored solution — facility, technology, AI or GCC strategy.",
  },
  {
    step: "03",
    title: "Deploy",
    desc: "Rapid implementation with dedicated teams and milestone-based delivery.",
  },
  {
    step: "04",
    title: "Optimize",
    desc: "Continuous improvement, performance reviews and long-term support.",
  },
];

export default function Home() {
  return (
    <div className="bg-[#EFF6FF] font-sans antialiased">
      {/* HERO */}
      <section className="relative bg-[#EFF6FF] overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(rgba(11,110,153,0.18) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute -top-24 left-8 w-72 h-72 rounded-full bg-[#0B6E99]/15 blur-3xl animate-drift pointer-events-none" />
        <div className="absolute bottom-10 right-8 w-80 h-80 rounded-full bg-[#0D4F72]/10 blur-3xl animate-drift pointer-events-none" />
        <div className="absolute top-0 right-0 w-[50%] h-full bg-gradient-to-l from-[#0B6E99]/8 to-transparent pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-8 min-h-[90vh] items-center py-16">
            <div className="lg:col-span-6 xl:col-span-5 py-8 lg:pr-8">
              <div className="inline-flex items-center gap-2 bg-[#0B6E99]/15 border border-[#0B6E99]/40 rounded-full px-3 sm:px-4 py-1.5 mb-8">
                <Sparkles className="w-3.5 h-3.5 text-[#0B6E99] shrink-0" />
                <span className="text-[#0D4F72] text-[10px] sm:text-xs font-bold tracking-wide">
                  Transformation &amp; Global Delivery Partner · 19+ Years of
                  Excellence
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black text-[#0D1F2F] leading-[1.0] tracking-tight">
                Smart Facilities.
                <br />
                <span className="relative inline-block mt-1">
                  <span className="relative z-10 text-[#0B6E99]">
                    Intelligent
                  </span>
                  <span className="absolute bottom-1 left-0 right-0 h-3 bg-[#0B6E99]/15 -z-0 rounded" />
                </span>{" "}
                Systems.
                <br />
                Global Ops.
              </h1>

              <p className="mt-6 text-[#5C5C5C] text-base sm:text-lg leading-relaxed max-w-lg">
                We help businesses streamline operations, adopt AI-driven
                solutions, and build scalable Global Capability Centers in
                India.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {industriesFocused.map((ind) => (
                  <span
                    key={ind}
                    className="text-xs bg-white border border-[#BFDBFE] text-[#4A4A4A] px-3 py-1 rounded-full font-medium hover:border-[#0B6E99] hover:text-[#0D4F72] transition-colors cursor-default"
                  >
                    {ind}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 bg-[#0B6E99] text-white px-6 sm:px-7 py-3 sm:py-3.5 font-bold text-sm tracking-wide rounded-full hover:bg-[#0D4F72] transition-all shadow-lg shadow-slate-300/30"
                >
                  Get a Free Consultation
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2.5 border border-[#BFDBFE] bg-white text-[#0D1F2F] px-6 sm:px-7 py-3 sm:py-3.5 font-semibold text-sm rounded-full hover:border-[#0B6E99] hover:text-[#0D4F72] transition-all"
                >
                  Explore Services
                </Link>
              </div>

              <div className="mt-10 pt-8 border-t border-[#BFDBFE]">
                <p className="text-[10px] text-[#9A9A9A] uppercase tracking-widest mb-3 font-semibold">
                  Trusted by leading brands
                </p>
                <div className="flex flex-wrap gap-y-1.5 items-center">
                  {trustedBy.map((b, i) => (
                    <span key={b} className="flex items-center">
                      <span className="text-sm font-bold text-[#BEBEBE]">
                        {b}
                      </span>
                      {i < trustedBy.length - 1 && (
                        <span className="mx-2 text-[#DEDEDE] font-light select-none">
                          •
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 xl:col-span-7 relative flex items-center justify-end py-8 lg:py-0">
              <div className="relative w-full max-w-lg ml-auto">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-slate-300/25 aspect-[4/5]">
                  <Image
                    src="/Lotus_home3.jpg"
                    alt="LOTGLO SOFTWARE (OPC) PRIVATE LIMITED driving AI and GCC solutions"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B6E99]/45 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="text-[10px] text-[#9A9A9A] uppercase tracking-widest font-semibold">
                          Cost Reduction
                        </div>
                        <div className="text-xl font-black text-[#0D1F2F] mt-0.5">
                          30–50%{" "}
                          <span className="text-sm font-normal text-[#7A7A7A]">
                            avg savings
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1">
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700 text-xs font-bold">
                          Via GCC & AI
                        </span>
                      </div>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#BFDBFE] overflow-hidden">
                      <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#0B6E99] to-[#0B6E99]" />
                    </div>
                    <div className="mt-1.5 flex justify-between text-[10px] text-[#ABABAB]">
                      <span>Traditional</span>
                      <span className="text-[#0D4F72] font-semibold">
                        LOTGLO SOFTWARE (OPC) PRIVATE LIMITED
                      </span>
                      <span>Optimal</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative border-t border-[#BFDBFE] bg-white">
          <div className="mx-auto max-w-7xl px-0 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4">
              {heroStats.map(({ value, label, icon: Icon }, index) => (
                <div
                  key={label}
                  className={[
                    "flex items-center gap-3 px-4 sm:px-6 py-5 sm:py-6",
                    "border-b border-[#BFDBFE] md:border-b-0",
                    index >= 2 ? "border-b-0" : "",
                    index % 2 === 0 ? "border-r border-[#BFDBFE]" : "",
                    index < 3 ? "md:border-r md:border-[#BFDBFE]" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0B6E99]/10 grid place-items-center shrink-0">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#0B6E99]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-lg sm:text-2xl font-black text-[#0D1F2F] leading-none">
                      {value}
                    </div>
                    <div className="text-[10px] sm:text-xs text-[#9A9A9A] mt-1 font-medium leading-tight">
                      {label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-28 bg-[#EFF6FF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-slate-300/20 aspect-[3/4]">
                <Image
                  src="/Lotus_home1.jpg"
                  alt="LOTGLO SOFTWARE (OPC) PRIVATE LIMITED office and leadership team"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-5 bg-[#0B6E99] p-6 rounded-2xl shadow-xl">
                <div className="text-white font-black text-4xl leading-none">
                  19+
                </div>
                <div className="text-white/70 text-xs font-bold mt-1 leading-tight">
                  Years of
                  <br />
                  Excellence
                </div>
              </div>
              <div className="absolute -top-4 -left-4 bg-white shadow-lg rounded-xl p-4 border border-[#BFDBFE]">
                <div className="text-[#0D1F2F] font-black text-2xl leading-none">
                  500+
                </div>
                <div className="text-[#9A9A9A] text-xs mt-1 font-medium">
                  Happy Clients
                </div>
              </div>
            </div>

            <div>
              <p className="text-[#0B6E99] font-bold uppercase text-xs tracking-[0.2em] mb-4">
                Who We Are
              </p>
              <h2 className="text-4xl md:text-5xl font-black text-[#0D1F2F] leading-tight">
                Your partner in operations,
                <br />
                technology &{" "}
                <span className="text-[#0B6E99]">global growth</span>
              </h2>
              <p className="mt-6 text-[#5C5C5C] leading-relaxed">
                At LOTGLO SOFTWARE (OPC) PRIVATE LIMITED, we help businesses transform how
                they operate — combining facility management expertise,
                AI-driven automation and Global Capability Center delivery into
                one unified partnership.
              </p>
              <ul className="mt-8 space-y-3.5">
                {[
                  "End-to-end facility and operations management across India",
                  "AI and automation solutions that deliver measurable ROI",
                  "GCC setup and management — from strategy to day-to-day ops",
                  "Business consulting aligned to growth and efficiency goals",
                ].map((b) => (
                  <li key={b} className="flex gap-3 items-start">
                    <CheckCircle2 className="w-5 h-5 text-[#0B6E99] shrink-0 mt-0.5" />
                    <span className="text-[#3A3A3A] text-sm leading-relaxed">
                      {b}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="mt-10 inline-flex items-center gap-2 bg-[#0B6E99] text-white px-7 py-3.5 rounded-full font-bold text-sm hover:bg-[#0D4F72] transition-all shadow-md shadow-slate-300/30"
              >
                Our Story <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { src: "/Lotglo-About1.jpg", label: "Operations", caption: "Modern facilities and teams." },
                  { src: "/Lotglo-About2.jpg", label: "Technology", caption: "Digital workflows and AI." },
                  { src: "/Lotglo-About3.jpg", label: "Growth", caption: "Scalable global delivery." },
                ].map((item) => (
                  <div key={item.src} className="overflow-hidden rounded-3xl shadow-lg shadow-slate-200/70 bg-white">
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={item.src}
                        alt={item.label}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <div className="text-sm font-semibold text-[#0D1F2F]">
                        {item.label}
                      </div>
                      <p className="text-xs text-[#64748B] mt-1">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-[#0B6E99] font-bold uppercase text-xs tracking-[0.2em] mb-3">
              Why LOTGLO SOFTWARE (OPC) PRIVATE LIMITED
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-[#0D1F2F]">
              The difference you can measure
            </h2>
            <p className="mt-4 text-[#6A6A6A] max-w-xl mx-auto text-sm leading-relaxed">
              Every claim backed by real numbers. Every promise backed by a
              dedicated team.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {why.map(({ Icon, title, desc, stat }) => (
              <div
                key={title}
                className="group bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-6 hover:border-[#0B6E99] hover:bg-white hover:shadow-xl hover:shadow-slate-300/20 transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#0B6E99] text-[#0B6E99] grid place-items-center group-hover:bg-[#0B6E99] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-black text-[#0D4F72] bg-[#0B6E99]/12 px-3 py-1 rounded-full border border-[#0B6E99]/20">
                    {stat}
                  </span>
                </div>
                <h3 className="font-bold text-[#0D1F2F] text-base mb-2">
                  {title}
                </h3>
                <p className="text-[#7A7A7A] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-28 bg-[#EFF6FF] text-[#0D1F2F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-[#0B6E99] font-bold uppercase text-xs tracking-[0.2em] mb-4">
                What We Do
              </p>
              <h2 className="text-4xl md:text-5xl font-black text-[#0D1F2F] leading-tight">
                Five services,
                <br />
                one trusted partner
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border border-[#0B6E99]/20 text-[#0D1F2F] px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#0B6E99] hover:text-white transition-all shrink-0"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="divide-y divide-[#0D1F2F]/[0.06]">
            {SERVICES.map((s, i) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group flex items-center gap-4 sm:gap-5 py-5 hover:bg-[#0B6E99]/[0.04] px-3 sm:px-4 -mx-3 sm:-mx-4 rounded-xl transition-colors"
              >
                <span className="text-[#0B6E99]/20 font-black text-sm w-7 sm:w-8 shrink-0 tabular-nums">
                  {String(i + 1).padStart(2, "00")}
                </span>
                <div className="w-9 h-9 sm:w-10 sm:h-10 border border-[#0B6E99]/15 grid place-items-center shrink-0 rounded-xl group-hover:border-[#0B6E99] group-hover:bg-[#0B6E99]/10 transition-colors">
                  <s.icon className="w-4 h-4 text-[#0B6E99]/60 group-hover:text-[#0B6E99] transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-[#0D1F2F] group-hover:text-[#0B6E99] transition-colors text-sm sm:text-base">
                    {s.title}
                  </h3>
                  <p className="text-[#0D1F2F]/40 text-xs sm:text-sm mt-0.5 truncate">
                    {s.short}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#0D1F2F]/15 group-hover:text-[#0B6E99] transition-colors shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AI HIGHLIGHT */}
      <section className="py-28 bg-[#EFF6FF] text-[#0D1F2F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#0B6E99]/15 border border-[#0B6E99]/40 rounded-full px-4 py-1.5 mb-6">
                <BrainCircuit className="w-3.5 h-3.5 text-[#0B6E99]" />
                <span className="text-[#0D4F72] text-xs font-bold tracking-wide uppercase">
                  AI & Automation
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-[#0D1F2F] leading-tight">
                AI-Powered Automation
                <br />
                <span className="text-[#0B6E99]">for Smarter Operations</span>
              </h2>
              <p className="mt-6 text-[#5C5C5C] leading-relaxed">
                We implement practical AI solutions that reduce manual work,
                improve accuracy and enhance customer experience — from
                intelligent workflows to predictive analytics.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  {
                    title: "Process Automation",
                    desc: "Eliminate repetitive tasks",
                  },
                  {
                    title: "AI Chatbots",
                    desc: "24/7 customer & internal support",
                  },
                  {
                    title: "Data Analytics",
                    desc: "Real-time business dashboards",
                  },
                  {
                    title: "Predictive Insights",
                    desc: "Forecast trends & optimize",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="bg-white border border-[#BFDBFE] rounded-xl p-4 hover:border-[#0B6E99] hover:shadow-md transition-all"
                  >
                    <div className="font-bold text-[#0D1F2F] text-sm">
                      {item.title}
                    </div>
                    <div className="text-[#7A7A7A] text-xs mt-1">
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/services/ai-automation"
                className="mt-8 inline-flex items-center gap-2 bg-[#0B6E99] text-white px-7 py-3.5 rounded-full font-bold text-sm hover:bg-[#0D4F72] transition-all shadow-lg shadow-[#0B6E99]/25"
              >
                Explore AI Solutions <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-slate-300/20 aspect-[4/3]">
                <Image
                  src="/Lotglo-Service_1.jpeg"
                  alt="AI automation and intelligent systems"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B6E99]/35 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-[#BFDBFE]">
                  <div className="text-[10px] text-[#0B6E99] uppercase tracking-widest font-bold mb-1">
                    Automation Impact
                  </div>
                  <div className="text-[#0D1F2F] font-black text-xl">
                    60%{" "}
                    <span className="text-sm font-normal text-[#7A7A7A]">
                      reduction in manual effort
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GCC HIGHLIGHT */}
      <section className="py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-slate-300/20 aspect-[4/3]">
                <Image
                  src="/Lotus_home2.jpg"
                  alt="Global Capability Center operations in India"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B6E99]/40 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                  <div className="text-[10px] text-[#9A9A9A] uppercase tracking-widest font-bold mb-1">
                    GCC Cost Advantage
                  </div>
                  <div className="text-[#0D1F2F] font-black text-xl">
                    30–50%{" "}
                    <span className="text-sm font-normal text-[#7A7A7A]">
                      savings vs onshore
                    </span>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-[#0B6E99] p-5 rounded-2xl shadow-xl">
                <Globe2 className="w-7 h-7 text-white mb-1" />
                <div className="text-white font-black text-lg leading-none">
                  India
                </div>
                <div className="text-white/70 text-xs font-bold mt-0.5">
                  GCC Hub
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 bg-[#0B6E99]/10 border border-[#0B6E99]/30 rounded-full px-4 py-1.5 mb-6">
                <Globe2 className="w-3.5 h-3.5 text-[#0B6E99]" />
                <span className="text-[#0D4F72] text-xs font-bold tracking-wide uppercase">
                  GCC Services
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-[#0D1F2F] leading-tight">
                Build Your Global
                <br />
                Capability Center
                <br />
                <span className="text-[#0B6E99]">in India</span>
              </h2>
              <p className="mt-6 text-[#5C5C5C] leading-relaxed">
                From infrastructure and hiring to operations and technology, we
                help you establish and scale high-performing GCCs — so you get
                the full benefit of India&apos;s talent and cost advantage.
              </p>
              <div className="mt-8 space-y-3">
                {[
                  "GCC Strategy, location selection & compliance roadmap",
                  "End-to-end talent acquisition & team building",
                  "Facility setup, IT infrastructure & office management",
                  "Ongoing operations, governance & performance support",
                ].map((item) => (
                  <div key={item} className="flex gap-3 items-start">
                    <CheckCircle2 className="w-5 h-5 text-[#0B6E99] shrink-0 mt-0.5" />
                    <span className="text-[#3A3A3A] text-sm leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
              <Link
                href="/services/gcc-services"
                className="mt-8 inline-flex items-center gap-2 bg-[#0B6E99] text-white px-7 py-3.5 rounded-full font-bold text-sm hover:bg-[#0D4F72] transition-all shadow-md shadow-slate-300/30"
              >
                Start Your GCC <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-28 bg-[#EFF6FF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-[#0B6E99] font-bold uppercase text-xs tracking-[0.2em] mb-4">
                Industries We Serve
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-[#0D1F2F] leading-tight">
                Specialised solutions across every vertical
              </h2>
              <p className="mt-4 text-[#6A6A6A] text-sm leading-relaxed">
                From AI-driven BFSI operations to GCC delivery for manufacturing
                — our teams bring domain expertise that goes beyond generic
                service delivery.
              </p>
              <div className="mt-8 relative rounded-2xl overflow-hidden aspect-[4/3] shadow-xl">
                <Image
                  src="/Lotglo-Industry1.jpg"
                  alt="Cross-industry operations and solutions"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1F2F]/65 via-[#0D1F2F]/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#0B6E99] mb-1">
                    Cross-Industry Expertise
                  </div>
                  <div className="font-bold text-white text-sm">
                    5 Sectors & Growing
                  </div>
                  <div className="text-white/60 text-xs mt-0.5">
                    AI, GCC and Facility solutions for each
                  </div>
                </div>
              </div>
              <Link
                href="/industries"
                className="mt-6 inline-flex items-center gap-2 text-[#0D1F2F] font-bold text-sm uppercase tracking-wide border-b-2 border-[#0B6E99] pb-0.5 hover:text-[#0D4F72] transition-colors"
              >
                View All Industries <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-5">
              {INDUSTRIES.map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="group bg-white border border-[#BFDBFE] rounded-2xl p-5 sm:p-7 hover:border-[#0B6E99] hover:shadow-md transition-all flex gap-4 sm:gap-5 items-start"
                >
                  <span className="w-12 h-12 sm:w-14 sm:h-14 bg-[#0B6E99] text-[#0B6E99] grid place-items-center rounded-xl shrink-0 group-hover:bg-[#0B6E99] group-hover:text-white transition-colors">
                    <ind.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-[#0D1F2F] text-sm sm:text-base group-hover:text-[#0D4F72] transition-colors">
                      {ind.title}
                    </span>
                    <span className="block text-xs sm:text-sm text-[#8A8A8A] mt-1.5 sm:mt-2 line-clamp-2 leading-relaxed">
                      {ind.short}
                    </span>
                  </span>
                  <ChevronRight className="w-5 h-5 text-[#0B6E99] opacity-0 group-hover:opacity-100 shrink-0 mt-0.5 transition-opacity" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-16">
            <p className="text-[#0B6E99] font-bold uppercase text-xs tracking-[0.2em] mb-3">
              Our Process
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-[#0D1F2F]">
              How we deliver results
            </h2>
            <p className="mt-3 text-[#6A6A6A] text-sm max-w-lg mx-auto">
              A proven 4-step engagement — from discovery to optimisation —
              designed for lasting impact.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 relative">
            <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-[#BFDBFE] z-0" />
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="relative flex flex-col items-center text-center px-3 sm:px-6 py-8"
              >
                <div className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#0B6E99] text-[#0B6E99] flex items-center justify-center font-black text-base sm:text-lg mb-5 shadow-lg ring-4 ring-white">
                  {step.step}
                </div>
                <h3 className="font-bold text-[#0D1F2F] text-xs sm:text-sm mb-2">
                  {step.title}
                </h3>
                <p className="text-[#8A8A8A] text-[11px] sm:text-xs leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="pt-10 pb-16 bg-[#EFF6FF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
            <div>
              <p className="text-[#0B6E99] font-bold uppercase text-xs tracking-[0.2em] mb-3">
                Client Stories
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-[#0D1F2F]">
                What our clients say
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[#0D1F2F]">4.9 / 5</span>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#0B6E99] text-[#0B6E99]"
                  />
                ))}
              </div>
              <span className="text-xs text-[#9A9A9A]">200+ reviews</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white border border-[#BFDBFE] rounded-2xl p-6 flex flex-col hover:border-[#0B6E99] hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-0.5 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-[#0B6E99] text-[#0B6E99]"
                    />
                  ))}
                </div>
                <Quote className="w-6 h-6 text-[#BFDBFE] mb-3" />
                <p className="text-[#3A3A3A] text-sm leading-relaxed flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 pt-5 border-t border-[#EFF6FF] flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0B6E99] text-[#0B6E99] flex items-center justify-center font-black text-xs shrink-0">
                    {t.initial}
                  </div>
                  <div>
                    <div className="font-bold text-[#0D1F2F] text-sm leading-tight">
                      {t.name}
                    </div>
                    <div className="text-[#9A9A9A] text-xs mt-0.5">
                      {t.role} · {t.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="bg-[#0B6E99] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-3">
            Ready to Scale Smarter?
          </h2>
          <p className="text-white/80 text-sm mb-6 max-w-md mx-auto">
            Let&apos;s build your next phase of growth — AI, GCC, Facility
            Management and beyond.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-[#0B6E99] px-8 py-3.5 rounded-full font-bold text-sm hover:bg-[#0B6E99] hover:text-white transition-all"
          >
            Get a Free Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* CONTACT STRIP */}
      {/* <section className="bg-[#0D1F2F] py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-white">
            <span className="flex items-center gap-2 text-sm font-bold">
              <MapPin className="w-4 h-4 shrink-0" /> Hyderabad, Telangana
            </span>
            <span className="flex items-center gap-2 text-sm font-bold">
              <Phone className="w-4 h-4 shrink-0" /> +91 83411 16676
            </span>
            <span className="hidden md:flex items-center gap-2 text-sm font-bold">
              <Mail className="w-4 h-4 shrink-0" /> sales@lotusglobaltech.in
            </span>
          </div>
          <div className="flex gap-3">
            <Link
              href="/services/ai-automation"
              className="inline-flex items-center gap-1.5 border border-white/20 text-white px-5 py-2 rounded-full text-xs font-semibold hover:border-[#0B6E99] hover:bg-[#0B6E99] transition-all"
            >
              <BrainCircuit className="w-3.5 h-3.5" /> AI Solutions
            </Link>
            <Link
              href="/services/gcc-services"
              className="inline-flex items-center gap-1.5 border border-white/20 text-white px-5 py-2 rounded-full text-xs font-semibold hover:border-[#0B6E99] hover:bg-[#0B6E99] transition-all"
            >
              <Building2 className="w-3.5 h-3.5" /> GCC Setup
            </Link>
          </div>
        </div>
      </section> */}
    </div>
  );
}
