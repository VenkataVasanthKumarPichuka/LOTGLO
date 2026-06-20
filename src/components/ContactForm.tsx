"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { COMPANY } from "@/data/site";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-3 gap-10">
        {/* Contact info */}
        <div className="space-y-5">
          {[
            { Icon: MapPin, title: "Our Office", value: COMPANY.address },
            { Icon: Phone, title: "Call Us", value: COMPANY.phone },
            { Icon: Mail, title: "Email Us", value: COMPANY.email },
          ].map(({ Icon, title, value }) => (
            <div key={title} className="p-6 rounded-2xl bg-white border border-slate-200 flex gap-4">
              <span className="w-12 h-12 rounded-xl bg-brand-100 text-brand-700 grid place-items-center shrink-0">
                <Icon className="w-5 h-5" />
              </span>
              <div>
                <div className="text-sm text-slate-500">{title}</div>
                <div className="font-semibold text-slate-900 mt-0.5">{value}</div>
              </div>
            </div>
          ))}
          <div className="rounded-2xl overflow-hidden border border-slate-200">
            <iframe
              title="Map"
              src="https://www.google.com/maps?q=Hyderabad,India&output=embed"
              className="w-full h-56"
              loading="lazy"
            />
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-2 rounded-2xl bg-white border border-slate-200 p-8 shadow-sm">
          {submitted ? (
            <div className="text-center py-16">
              <div className="mx-auto w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 grid place-items-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="mt-5 text-2xl font-bold">Thank you!</h3>
              <p className="mt-2 text-slate-600">
                We&apos;ve received your message and will reach out within one business day.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-full bg-brand-600 text-white px-6 py-2.5 font-semibold"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-semibold text-slate-800">Full name *</label>
                <input required className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-800">Email *</label>
                <input required type="email" className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-800">Phone</label>
                <input className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-800">Company</label>
                <input className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-semibold text-slate-800">I&apos;m interested in</label>
                <select className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 bg-white focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100">
                  <option>Permanent Staffing</option>
                  <option>Contract Staffing</option>
                  <option>Hire-Train-Deploy</option>
                  <option>Offshore Staffing</option>
                  <option>RPO</option>
                  <option>Payroll Outsourcing</option>
                  <option>HR Consulting</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-semibold text-slate-800">Message *</label>
                <textarea required rows={5} className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100" />
              </div>
              <div className="sm:col-span-2">
                <button className="inline-flex items-center gap-2 rounded-full bg-brand-600 hover:bg-brand-700 text-white px-7 py-3 font-semibold shadow-md">
                  Send message <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
