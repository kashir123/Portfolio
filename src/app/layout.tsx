import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { data } from "@/lib/data";
import "./globals.css";

// Self-hosted via next/font: zero layout shift, no third-party request.
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://kashir-waseem.vercel.app"),
  title: {
    default: `${data.name} — ${data.role}`,
    template: `%s — ${data.name}`,
  },
  description: data.shortIntro,
  keywords: [
    "Backend Engineer",
    "Java Developer",
    "Spring Boot",
    "Fintech",
    "London",
    "React",
    "TypeScript",
    data.name,
  ],
  authors: [{ name: data.name }],
  creator: data.name,
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://kashir-waseem.vercel.app",
    title: `${data.name} — ${data.role}`,
    description: data.shortIntro,
    siteName: data.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${data.name} — ${data.role}`,
    description: data.shortIntro,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
