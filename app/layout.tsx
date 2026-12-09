import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono } from "next/font/google";
import PortfolioShell from "@/components/PortfolioShell";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#faf9f6",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gunukim.com"),
  title: "Gunu Kim — Operations Generalist & AI Operations Builder",
  description:
    "Portfolio hub of Gunu Kim: 4+ years of operations leadership plus practical AI tools like Statement Lens, PO Lens, Page2Sheet, and Paradox Maker. Ask the AI assistant about his experience.",
  openGraph: {
    title: "Gunu Kim — Operations Generalist & AI Operations Builder",
    description:
      "Operations leadership meets practical AI prototyping. Explore projects and chat with the portfolio assistant.",
    url: "https://www.gunukim.com",
    siteName: "gunukim.com",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gunu Kim — Operations Generalist & AI Operations Builder",
    description:
      "Operations leadership meets practical AI prototyping. Explore projects and chat with the portfolio assistant.",
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <PortfolioShell>{children}</PortfolioShell>
        <Analytics />
      </body>
    </html>
  );
}
