import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { Shell } from "@/components/ide/Shell";
import { docs, tree } from "@/lib/files";
import "./globals.css";

const mono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const description =
  "Software engineer from Porto, Portugal, focused on backend and cloud development, with applied AI as a growing specialisation.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tiago Ribeiro — Software Engineer",
    template: "%s — Tiago Ribeiro",
  },
  description,
  authors: [{ name: "Tiago Ribeiro" }],
  openGraph: {
    title: "Tiago Ribeiro — Software Engineer",
    description,
    url: "/",
    siteName: "Tiago Ribeiro",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tiago Ribeiro — Software Engineer",
    description,
  },
};

const docInfo = docs.map(({ href, title, crumbs }) => ({ href, title, crumbs }));

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${mono.variable} antialiased`}>
      <body>
        <Shell tree={tree} docs={docInfo}>
          {children}
        </Shell>
      </body>
    </html>
  );
}
