import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Noto_Sans_Devanagari,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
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
    "Your Entire Institute. Under One Control. Run admissions, fees, batches, attendance, online exams, parent updates, and your institute website from one Director-first platform.",
  keywords: [
    "coaching institute management software",
    "InstituteOS",
    "coaching management app",
    "online test software for coaching",
    "institute fee management",
    "student attendance software",
    "parent student portal",
    "coaching institute website builder",
  ],
  authors: [{ name: "InstituteOS" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "InstituteOS",
    title: "InstituteOS — Your Entire Institute. Under One Control.",
    description:
      "Run your entire institute from one place. Stay in control of every admission, fee collection, batch, teacher, student, and parent update.",
  },
  twitter: {
    card: "summary_large_image",
    title: "InstituteOS — Coaching Institute Management Software & App",
    description:
      "Manage admissions, batches, attendance, online tests, scholarships, fees, and your institute website in one easy platform.",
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
    <html
      lang="en"
      className={`${sans.variable} ${devanagari.variable} ${mono.variable}`}
    >
      <body className="min-h-screen font-[family-name:var(--font-sans),var(--font-devanagari),sans-serif] text-slate-950 antialiased">
        {children}
      </body>
    </html>
  );
}
