"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import { SERVICES, INDUSTRIES } from "../data/site";
import Image from "next/image";

const simpleLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkBase =
    "px-3 py-2 text-[15px] font-medium text-slate-700 hover:text-[#0D4F72] transition-colors";
  const activeCls = "text-[#0B6E99]";

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="bg-[#0B6E99] py-2">
        <div className="mx-auto max-w-7xl px-6 flex items-center justify-between text-white text-xs font-semibold tracking-wide">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            Now Offering GCC Setup & AI Automation · Free Consultation Available
          </span>
          <span className="hidden md:flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3 h-3" /> +91 83411 16676
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="w-3 h-3" /> sales@lotgloglobaltech.in
            </span>
          </span>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className={`bg-white/95 backdrop-blur-sm border-b border-slate-200 transition-shadow ${
          scrolled ? "shadow-md" : "shadow-sm"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 flex items-center h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="/LotGlo-software-logo.jpg"
              alt="LOTGLO SOFTWARE (OPC) PRIVATE LIMITED"
              width={180}
              height={52}
              className="h-10 sm:h-12 w-auto"
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center justify-center gap-1 flex-1">
            {simpleLinks.map((l) => (
              <Link
                key={l.to}
                href={l.to}
                className={`${linkBase} ${pathname === l.to ? activeCls : ""}`}
              >
                {l.label}
              </Link>
            ))}

            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("services")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/services"
                className={`${linkBase} inline-flex items-center gap-1 ${
                  pathname.startsWith("/services") ? activeCls : ""
                }`}
              >
                Services <ChevronDown className="w-3.5 h-3.5" />
              </Link>
              {openDropdown === "services" && (
                <div className="absolute top-full left-0 w-64 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50">
                  {SERVICES.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 transition-colors"
                      onMouseEnter={(e) => {
                        (
                          e.currentTarget as HTMLAnchorElement
                        ).style.backgroundColor = "#EBF8FF";
                        (e.currentTarget as HTMLAnchorElement).style.color =
                          "#0D4F72";
                      }}
                      onMouseLeave={(e) => {
                        (
                          e.currentTarget as HTMLAnchorElement
                        ).style.backgroundColor = "";
                        (e.currentTarget as HTMLAnchorElement).style.color = "";
                      }}
                    >
                      <s.icon
                        className="w-4 h-4 shrink-0"
                        style={{ color: "#0B6E99" }}
                      />
                      {s.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Industries dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("industries")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/industries"
                className={`${linkBase} inline-flex items-center gap-1 ${
                  pathname.startsWith("/industries") ? activeCls : ""
                }`}
              >
                Industry Solutions <ChevronDown className="w-3.5 h-3.5" />
              </Link>
              {openDropdown === "industries" && (
                <div className="absolute top-full left-0 w-64 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50">
                  {INDUSTRIES.map((ind) => (
                    <Link
                      key={ind.slug}
                      href={`/industries/${ind.slug}`}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 transition-colors"
                      onMouseEnter={(e) => {
                        (
                          e.currentTarget as HTMLAnchorElement
                        ).style.backgroundColor = "#EBF8FF";
                        (e.currentTarget as HTMLAnchorElement).style.color =
                          "#0D4F72";
                      }}
                      onMouseLeave={(e) => {
                        (
                          e.currentTarget as HTMLAnchorElement
                        ).style.backgroundColor = "";
                        (e.currentTarget as HTMLAnchorElement).style.color = "";
                      }}
                    >
                      <ind.icon
                        className="w-4 h-4 shrink-0"
                        style={{ color: "#0B6E99" }}
                      />
                      {ind.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/contact"
              className={`${linkBase} ${pathname === "/contact" ? activeCls : ""}`}
            >
              Contact
            </Link>
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3 ml-auto shrink-0">
            <Link
              href="/contact"
              className="rounded-full text-white px-5 py-2 text-sm font-semibold transition-colors"
              style={{ backgroundColor: "#0B6E99" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                  "#0D4F72")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                  "#0B6E99")
              }
            >
              Get a Free Consultation
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="ml-auto lg:hidden p-2 rounded-lg hover:bg-slate-100"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pb-4">
            {simpleLinks.map((l) => (
              <Link
                key={l.to}
                href={l.to}
                className="block py-3 text-sm font-medium text-slate-700 border-b border-slate-100 hover:text-[#0D4F72] transition-colors"
              >
                {l.label}
              </Link>
            ))}

            <div className="border-b border-slate-100">
              <button
                className="w-full flex justify-between items-center py-3 text-sm font-medium text-slate-700"
                onClick={() =>
                  setOpenMobileGroup(
                    openMobileGroup === "services" ? null : "services",
                  )
                }
              >
                Services <ChevronDown className="w-4 h-4" />
              </button>
              {openMobileGroup === "services" && (
                <div className="pl-3 pb-2 space-y-1">
                  {SERVICES.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="flex items-center gap-2 py-2 text-sm text-slate-600 hover:text-[#0D4F72] transition-colors"
                    >
                      <s.icon
                        className="w-3.5 h-3.5"
                        style={{ color: "#0B6E99" }}
                      />
                      {s.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="border-b border-slate-100">
              <button
                className="w-full flex justify-between items-center py-3 text-sm font-medium text-slate-700"
                onClick={() =>
                  setOpenMobileGroup(
                    openMobileGroup === "industries" ? null : "industries",
                  )
                }
              >
                Industry Solutions <ChevronDown className="w-4 h-4" />
              </button>
              {openMobileGroup === "industries" && (
                <div className="pl-3 pb-2 space-y-1">
                  {INDUSTRIES.map((ind) => (
                    <Link
                      key={ind.slug}
                      href={`/industries/${ind.slug}`}
                      className="flex items-center gap-2 py-2 text-sm text-slate-600 hover:text-[#0D4F72] transition-colors"
                    >
                      <ind.icon
                        className="w-3.5 h-3.5"
                        style={{ color: "#0B6E99" }}
                      />
                      {ind.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/contact"
              className="block py-3 text-sm font-medium text-slate-700 border-b border-slate-100 hover:text-[#0D4F72] transition-colors"
            >
              Contact
            </Link>

            <Link
              href="/contact"
              className="mt-4 block text-center rounded-full text-white px-5 py-2.5 text-sm font-semibold"
              style={{ backgroundColor: "#0B6E99" }}
            >
              Get a Free Consultation
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
