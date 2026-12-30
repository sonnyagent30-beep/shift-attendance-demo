import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Shell from "@/components/Shell";
import { brand } from "@/data/demo";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const space = Space_Grotesk({ variable: "--font-space", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://sonnyagent30-beep.github.io"),
  title: {
    default: `${brand.product} — attendance demo`,
    template: `%s · ${brand.product}`,
  },
  description:
    "A front-end demo of an attendance and time product — clock-ins, timesheets, leave, terminals and reports. Prototype with sample data.",
  applicationName: brand.product,
  // basePath is not applied to absolute icon paths, so it is spelled out.
  icons: { icon: "/shift-demo/favicon.svg" },
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    title: `${brand.product} — attendance demo`,
    description: brand.prototypeNote,
  },
};

export const viewport: Viewport = {
  themeColor: "#0e1a17",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable}`}>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
