import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://prince-tsagli-portfolio.vercel.app"),
  title: {
    default: "Prince Tsagli Jr. | AI Transformation Operator-Builder",
    template: "%s | Prince Tsagli Jr.",
  },
  description:
    "Digital resume and proof-of-work portfolio for Prince Tsagli Jr., an enterprise AI transformation operator-builder focused on governance, adoption, workflow intelligence, and executive decision systems.",
  openGraph: {
    title: "Prince Tsagli Jr. | AI Transformation Operator-Builder",
    description:
      "Enterprise AI transformation, strategic operations, automation systems, market signal intelligence, and operating dashboard proof.",
    url: "https://prince-tsagli-portfolio.vercel.app",
    siteName: "Prince Tsagli Jr.",
    images: [
      {
        url: "/ai-command-cockpit.png",
        width: 1536,
        height: 864,
        alt: "AI command cockpit portfolio visual for Prince Tsagli Jr.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prince Tsagli Jr. | AI Transformation Operator-Builder",
    description:
      "Enterprise AI transformation portfolio with AI systems, market signal intelligence, workflow automation, and operating dashboard proof.",
    images: ["/ai-command-cockpit.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
