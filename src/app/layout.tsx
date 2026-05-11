import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mahidhar Yarra — AI/ML Engineer | Portfolio",
  description:
    "Portfolio of Mahidhar Yarra — AI/ML Engineer specializing in Autonomous Agents, Predictive SIEM, and High-Throughput Security Systems. Building intelligent systems with Llama 3.3, RAG, ClickHouse, and Milvus.",
  keywords: [
    "AI Engineer",
    "ML Engineer",
    "Autonomous Agents",
    "SIEM",
    "RAG",
    "LLM",
    "Mahidhar Yarra",
    "Portfolio",
    "Full Stack",
    "Python",
    "FastAPI",
  ],
  authors: [{ name: "Mahidhar Yarra" }],
  openGraph: {
    title: "Mahidhar Yarra — AI/ML Engineer",
    description:
      "Architecting Autonomous Agents and High-Throughput Security Systems.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahidhar Yarra — AI/ML Engineer",
    description:
      "Architecting Autonomous Agents and High-Throughput Security Systems.",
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
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="noise-overlay">{children}</body>
    </html>
  );
}
