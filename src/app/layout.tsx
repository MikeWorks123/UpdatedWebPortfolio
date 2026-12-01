import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.example.com",
  ),
  title: {
    default: "Power Platform Solution Architect & Consultant",
    template: "%s | Power Platform Consultant",
  },
  description:
    "End-to-end business process transformation using Power Apps, Power Automate, APIs, and centralized data systems.",
  keywords: [
    "Power Platform Consultant",
    "Power Apps Developer",
    "Power Automate",
    "Business Analyst",
    "Solution Architect",
    "API Integration",
  ],
  icons: {
    icon: "/icon.png?v=2",
    apple: "/icon.png?v=2",
  },
  openGraph: {
    title: "Power Platform Solution Architect & Consultant",
    description:
      "From process discovery and architecture to UAT, go-live, and support.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
