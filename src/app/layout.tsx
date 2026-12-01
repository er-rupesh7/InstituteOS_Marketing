import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "InstituteOS — Coaching Institute Management Software & App",
    template: "%s | InstituteOS",
  },
  description:
    "Run your entire coaching institute from one intelligent platform. Admissions CRM, batch & attendance tracking, proctored online exams, level placement, scholarships, fee ledgers, white-label institute websites, and role-based portals.",
  keywords: [
    "coaching institute management software",
    "InstituteOS",
    "coaching ERP",
    "online test and proctoring platform",
    "institute fee management",
    "JEE NEET coaching software",
    "student parent portal",
    "white label institute website builder",
  ],
  authors: [{ name: "InstituteOS" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "InstituteOS",
    title: "InstituteOS — Run Your Entire Coaching Institute From One Intelligent Platform",
    description:
      "Multi-tenant coaching institute operating system uniting Director analytics, Teacher operations, Student exams, Parent transparency, Fee ledgers, and white-label institute websites.",
  },
  twitter: {
    card: "summary_large_image",
    title: "InstituteOS — Coaching Institute Management Software & App",
    description:
      "Unify admissions, batches, online tests, scholarships, fees, and white-label institute websites in one multi-tenant platform.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090d16",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen font-[family-name:var(--font-sans)] text-slate-950 antialiased">
        {children}
      </body>
    </html>
  );
}
