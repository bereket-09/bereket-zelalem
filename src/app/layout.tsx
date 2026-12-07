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

const title = "Bereket Zelalem — Full-Stack Developer, Team Lead & AI Developer";
const description =
  "Senior backend & full-stack engineer, AI-focused builder and multi-region technical lead (LATAM · EMEA · APAC). Carrier-grade telecom platforms, ERPs, mobile apps and AI products — 30+ shipped.";

export const metadata: Metadata = {
  metadataBase: new URL("https://bereket-zelalem.vercel.app"),
  title,
  description,
  keywords: [
    "Bereket Zelalem", "senior backend engineer", "full-stack developer", "team lead",
    "telecom", "VAS", "USSD", "SMPP", "SS7", "AI developer", "mobile developer", "Ethiopia",
  ],
  authors: [{ name: "Bereket Zelalem" }],
  openGraph: {
    type: "website",
    title,
    description,
    url: "https://bereket-zelalem.vercel.app",
    siteName: "Bereket Zelalem",
    images: [{ url: "/work/nova-sms-overview.webp", width: 1600, height: 1000, alt: "Nova SMS — one of the platforms Bereket built" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/work/nova-sms-overview.webp"] },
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
