import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://princetsagli.com"),
  title: {
    default: "Prince Tsagli Jr. | AI Transformation & Systems Portfolio",
    template: "%s | Prince Tsagli Jr.",
  },
  description:
    "Proof-of-work portfolio for Prince Tsagli Jr.: six Copilot Studio AI agents deployed at AT&T delivering $550.8K in annual cost avoidance, plus agentic AI systems, workflow automation, product operations, and governed AI delivery.",
  keywords: [
    "AI transformation program manager",
    "Microsoft Copilot Studio",
    "AI agent development",
    "RAG architecture",
    "SharePoint governance",
    "Responsible AI",
    "AI operations",
    "technical program manager",
    "agentic AI systems",
    "workflow automation",
    "AI product operations",
    "Prince Tsagli",
  ],
  openGraph: {
    title: "Prince Tsagli Jr. | AI Agent Portfolio & Business Impact",
    description:
      "Six enterprise AI agents built on Copilot Studio, SharePoint, and RAG — $550.8K annual cost avoidance — plus a personally shipped portfolio of agentic workflows and AI products.",
    url: "https://princetsagli.com",
    siteName: "Prince Tsagli Jr. — Proof of Work",
    images: [{ url: "/ai-command-cockpit.png", width: 1536, height: 864, alt: "Prince Tsagli Jr. AI systems proof-of-work portfolio" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prince Tsagli Jr. | AI Agent Portfolio & Business Impact",
    description: "Six deployed enterprise AI agents, $550.8K annual cost avoidance, production AI systems, and a governed approach to AI transformation.",
    images: ["/ai-command-cockpit.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
