import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with LOTGLO SOFTWARE (OPC) PRIVATE LIMITED. We'll respond within one business day.",
  openGraph: {
    title: "Contact Us | LOTGLO SOFTWARE (OPC) PRIVATE LIMITED",
    description:
      "Get in touch with LOTGLO SOFTWARE (OPC) PRIVATE LIMITED. We'll respond within one business day.",
    url: "https://lotgloglobaltech.in/contact",
  },
  alternates: { canonical: "https://lotgloglobaltech.in/contact" },
};

export default function Contact() {
  return (
    <div>
      <PageHero
        title="Let's start a conversation"
        subtitle="Tell us about your hiring needs or business goals — our team will get back to you within one business day."
        crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
      />
      <ContactSection />
    </div>
  );
}

function ContactSection() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-14">
      <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-6 items-start">
        {/* LEFT — Office cards */}
        <div className="flex flex-col gap-4">
          <OfficeCard
            country="India office"
            flag={<IndiaFlag />}
            address={[
              "1st Floor, Prajay Corporate House,",
              "Begumpet, Hyderabad",
            ]}
            links={[
              {
                type: "phone",
                href: "tel:+918341116676",
                label: "+91 83411 16676",
              },
              {
                type: "email",
                href: "mailto:sales@lotgloglobaltech.in",
                label: "sales@lotgloglobaltech.in",
              },
              {
                type: "email",
                href: "mailto:hr@lotgloglobaltech.in",
                label: "hr@lotgloglobaltech.in",
              },
            ]}
          />
          <OfficeCard
            country="Canada office"
            flag={<CanadaFlag />}
            address={[
              "81, Rachel Street,",
              "Moncton, New Brunswick – E1G 6H9,",
              "Canada",
            ]}
            links={[
              {
                type: "phone",
                href: "tel:+15068994649",
                label: "+1 (506) 899-4649",
              },
            ]}
          />
        </div>

        {/* RIGHT — Contact form */}
        <div className="border border-gray-200 rounded-2xl p-8 bg-white shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            Send a message
          </h3>
          <p className="text-sm text-gray-400 mb-6 leading-relaxed">
            Fill in the details below and we&apos;ll get back to you shortly.
          </p>

          <form className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormField label="Name">
                <input
                  type="text"
                  placeholder="Your full name"
                  className="w-full px-4 py-3 text-sm text-gray-800 placeholder-gray-400
                             border border-gray-300 rounded-lg bg-white
                             focus:outline-none focus:ring-2 focus:ring-[#0B6E99] focus:border-[#0B6E99]
                             hover:border-gray-400 transition-colors"
                />
              </FormField>
              <FormField label="Email">
                <input
                  type="email"
                  placeholder="you@email.com"
                  required
                  className="w-full px-4 py-3 text-sm text-gray-800 placeholder-gray-400
                             border border-gray-300 rounded-lg bg-white
                             focus:outline-none focus:ring-2 focus:ring-[#0B6E99] focus:border-[#0B6E99]
                             hover:border-gray-400 transition-colors"
                />
              </FormField>
            </div>

            <FormField label="I'm interested in">
              <div className="relative">
                <select
                  defaultValue=""
                  className="w-full px-4 py-3 text-sm text-gray-800
                             border border-gray-300 rounded-lg bg-white appearance-none
                             focus:outline-none focus:ring-2 focus:ring-[#0B6E99] focus:border-[#0B6E99]
                             hover:border-gray-400 transition-colors cursor-pointer"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>AI &amp; Automation Solutions</option>
                  <option>GCC Setup &amp; Services</option>
                  <option>Permanent Staffing</option>
                  <option>Contract Staffing</option>
                  <option>Hire-Train-Deploy</option>
                  <option>Offshore Staffing</option>
                  <option>Business Consulting</option>
                  <option>Banking &amp; Finance</option>
                  <option>Healthcare &amp; Life Sciences</option>
                  <option>Hospitality</option>
                  <option>Education &amp; EdTech</option>
                </select>
                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              </div>
            </FormField>

            <FormField label="Message">
              <textarea
                rows={6}
                placeholder="Tell us about your requirements…"
                className="w-full px-4 py-3 text-sm text-gray-800 placeholder-gray-400
                           border border-gray-300 rounded-lg bg-white resize-none
                           focus:outline-none focus:ring-2 focus:ring-[#0B6E99] focus:border-[#0B6E99]
                           hover:border-gray-400 transition-colors"
              />
            </FormField>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#0B6E99] hover:bg-[#0D4F72] active:scale-[0.99]
                         text-white text-sm font-semibold rounded-xl transition-all shadow-sm
                         hover:shadow-md"
            >
              Send message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
        {label}
      </label>
      {children}
    </div>
  );
}

function OfficeCard({
  country,
  flag,
  address,
  links,
}: {
  country: string;
  flag: React.ReactNode;
  address: string[];
  links: { type: "phone" | "email"; href: string; label: string }[];
}) {
  return (
    <div className="relative border border-gray-200 rounded-xl p-6 bg-white shadow-sm overflow-hidden">
      {/* Gold top accent */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#0B6E99] rounded-t-xl" />

      <div className="flex items-center gap-2 text-xs font-semibold text-[#0D4F72] uppercase tracking-widest mb-3">
        {flag}
        {country}
      </div>

      <address className="not-italic text-sm text-gray-500 leading-relaxed mb-4 pb-4 border-b border-gray-100">
        {address.map((line, i) => (
          <span key={i}>
            {line}
            {i < address.length - 1 && <br />}
          </span>
        ))}
      </address>

      <div className="flex flex-col gap-2">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="flex items-center gap-3 text-sm text-gray-700 px-3 py-2 rounded-lg
                       hover:bg-[#EFF6FF] hover:text-[#0D4F72] border border-transparent
                       hover:border-[#BFDBFE] transition-all"
          >
            <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] flex items-center justify-center flex-shrink-0">
              {link.type === "phone" ? <PhoneIcon /> : <MailIcon />}
            </span>
            <span className="truncate">{link.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-3.5 h-3.5 fill-[#0B6E99]" viewBox="0 0 512 512">
      <path d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="w-3.5 h-3.5 fill-[#0B6E99]" viewBox="0 0 512 512">
      <path d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z" />
    </svg>
  );
}

function IndiaFlag() {
  return (
    <svg
      width="22"
      height="16"
      viewBox="0 0 22 16"
      className="rounded-sm"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="22" height="16" fill="#FF9933" />
      <rect y="5.3" width="22" height="5.4" fill="#fff" />
      <rect y="10.7" width="22" height="5.3" fill="#138808" />
      <circle
        cx="11"
        cy="8"
        r="2.2"
        fill="none"
        stroke="#000080"
        strokeWidth="0.6"
      />
    </svg>
  );
}

function CanadaFlag() {
  return (
    <svg
      width="22"
      height="16"
      viewBox="0 0 22 16"
      className="rounded-sm"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="22" height="16" fill="#fff" />
      <rect width="6" height="16" fill="#FF0000" />
      <rect x="16" width="6" height="16" fill="#FF0000" />
      <polygon
        points="11,3 12,7 16,7 13,9.5 14,13 11,10.5 8,13 9,9.5 6,7 10,7"
        fill="#FF0000"
      />
    </svg>
  );
}
