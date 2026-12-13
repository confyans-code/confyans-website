import type { Metadata } from "next";
import { Geist, Geist_Mono, Sora } from "next/font/google";
import "./globals.css";
import VisitTracker from "@/components/VisitTracker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://confyans.com"),
  title: {
    default: "Confyans — Software Development Company in Kozhikode, Kerala",
    template: "%s · Confyans",
  },
  description:
    "Confyans designs, builds and runs web apps, mobile apps, cloud infrastructure and AI products for growing businesses. Based at UL Cyberpark, Kozhikode.",
  openGraph: {
    type: "website",
    siteName: "Confyans",
    title: "Confyans — Software that earns your confidence",
    description:
      "Web, mobile, cloud, DevOps, QA and AI engineering from a senior team in Kozhikode, Kerala.",
    images: ["/images/hero-visual.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${sora.variable} antialiased min-h-screen`}
      >
        <VisitTracker />
        {children}
      </body>
    </html>
  );
}
