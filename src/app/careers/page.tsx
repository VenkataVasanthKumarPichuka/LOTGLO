import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, MapPin, Clock, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join LOTGLO SOFTWARE (OPC) PRIVATE LIMITED. Explore openings across engineering, consulting, recruitment and operations.",
  openGraph: {
    title: "Careers | LOTGLO SOFTWARE (OPC) PRIVATE LIMITED",
    description:
      "Join LOTGLO SOFTWARE (OPC) PRIVATE LIMITED. Explore openings across engineering, consulting, recruitment and operations.",
    url: "https://lotgloglobaltech.in/careers",
  },
  alternates: { canonical: "https://lotgloglobaltech.in/careers" },
};

const jobs = [
  {
    title: "Senior Full-Stack Engineer",
    location: "Hyderabad / Remote",
    type: "Full-time",
    dept: "Engineering",
  },
  {
    title: "Talent Acquisition Specialist",
    location: "Bangalore",
    type: "Full-time",
    dept: "Recruitment",
  },
  {
    title: "HR Consultant",
    location: "Mumbai",
    type: "Full-time",
    dept: "Consulting",
  },
  {
    title: "Cloud DevOps Engineer",
    location: "Pune / Remote",
    type: "Contract",
    dept: "Engineering",
  },
  {
    title: "Payroll Operations Lead",
    location: "Hyderabad",
    type: "Full-time",
    dept: "Operations",
  },
  {
    title: "Business Development Manager",
    location: "Delhi NCR",
    type: "Full-time",
    dept: "Sales",
  },
];

export default function Careers() {
  return (
    <div>
      <PageHero
        title="Build your career with us"
        subtitle="Be part of a passionate team that's reshaping how businesses build and scale teams."
        crumbs={[{ label: "Home", to: "/" }, { label: "Careers" }]}
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-brand-600 font-semibold uppercase text-sm tracking-wider">
              Open Positions
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold">
              We&apos;re hiring across roles
            </h2>
          </div>
          <div className="mt-12 space-y-4">
            {jobs.map((j) => (
              <div
                key={j.title}
                className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-brand-300 hover:shadow-md transition-all flex flex-col md:flex-row md:items-center gap-4 md:gap-6"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-700 grid place-items-center shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900">{j.title}</h3>
                  <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {j.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {j.type}
                    </span>
                    <span>{j.dept}</span>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-600 text-white px-5 py-2 text-sm font-semibold hover:bg-brand-700"
                >
                  Apply now <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* <CTASection
        title="Don't see your role?"
        subtitle="We&apos;re always looking for great people. Send us your CV and we'll keep you in mind for upcoming roles."
        primaryLabel="Send your CV"
      /> */}
    </div>
  );
}
