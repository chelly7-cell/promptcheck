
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

const siteUrl = "https://promptcheck-jet.vercel.app";

const description =
  "Analyze, improve, and optimize your AI prompts. Get clear feedback, actionable recommendations, and better prompts.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "PromptCheck — Write Better Prompts",
    template: "%s | PromptCheck",
  },

  description,

  applicationName: "PromptCheck",

  keywords: [
    "AI prompts",
    "prompt analyzer",
    "prompt optimization",
    "AI tools",
    "prompt engineering",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    
    siteName: "PromptCheck",
    title: "PromptCheck — Write Better Prompts",
    description,
    locale: "en_US",
  },

  twitter: {
    card: "summary",
    title: "PromptCheck — Write Better Prompts",
    description,
  },

  robots: {
    index: true,
    follow: true,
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
