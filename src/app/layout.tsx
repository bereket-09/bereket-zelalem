import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif, Pacifico } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});
const pacifico = Pacifico({ variable: "--font-pacifico", subsets: ["latin"], weight: "400" });

const site = "https://portfolio.bz-solutions.com";
const title = "Bereket Zelalem — Senior Full-Stack Developer, Team Lead & AI Developer";
const description =
  "Bereket Zelalem is a senior full-stack developer, AI developer and international 24/7 team lead in Addis Ababa, Ethiopia. Telecom & VAS platforms, web and mobile apps and AI products — 30+ shipped.";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: title, template: "%s — Bereket Zelalem" },
  description,
  applicationName: "Bereket Zelalem",
  keywords: [
    "Bereket Zelalem", "Bereket Zelalem portfolio", "senior full-stack developer", "senior backend engineer",
    "team lead", "AI developer", "telecom engineer", "VAS engineer", "USSD", "SMPP", "SS7",
    "mobile app developer", "software engineer Ethiopia", "Addis Ababa developer", "Roha Labs",
  ],
  authors: [{ name: "Bereket Zelalem", url: site }],
  creator: "Bereket Zelalem",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "profile",
    firstName: "Bereket",
    lastName: "Zelalem",
    title,
    description,
    url: site,
    siteName: "Bereket Zelalem",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico" }],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = { themeColor: "#06070b", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrument.variable} ${pacifico.variable} antialiased`}
    >
      <body className="min-h-dvh bg-ink text-fg">{children}</body>
    </html>
  );
}
