import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";

export const metadata: Metadata = {
  title: {
    default: "LOTGLO SOFTWARE (OPC) PRIVATE LIMITED | AI, GCC and Facility Management India",
    template: "%s | LOTGLO SOFTWARE (OPC) PRIVATE LIMITED",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.png", sizes: "256x256", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  description:
    "LOTGLO SOFTWARE (OPC) PRIVATE LIMITED helps businesses streamline operations, adopt AI-driven automation, and build scalable Global Capability Centers in India — across Banking, Healthcare, Hospitality, Manufacturing and EdTech.",
  keywords:
    "AI automation India, GCC setup India, Global Capability Center, facility management India, IT services India, business consulting, AI solutions, offshore operations, Hyderabad, Bengaluru",
  authors: [{ name: "LOTGLO SOFTWARE (OPC) PRIVATE LIMITED" }],
  metadataBase: new URL("https://lotusglobaltech.in"),
  openGraph: {
    title:
      "LOTGLO SOFTWARE (OPC) PRIVATE LIMITED | Smart Facilities. Intelligent Systems. Global Operations.",
    description:
      "Smart Facilities. Intelligent Systems. Global Operations. End-to-end AI, GCC and facility management solutions for modern businesses.",
    url: "https://lotusglobaltech.in",
    siteName: "LOTGLO SOFTWARE (OPC) PRIVATE LIMITED",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "LOTGLO SOFTWARE (OPC) PRIVATE LIMITED",
    description: "Smart Facilities. Intelligent Systems. Global Operations.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://lotusglobaltech.in" },
  verification: {
    google: "your-google-verification-token",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link rel="icon" type="image/png" sizes="256x256" href="/favicon.png" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <StructuredData />
      </head>
      <body>
        <div className="min-h-screen flex flex-col bg-slate-50">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
