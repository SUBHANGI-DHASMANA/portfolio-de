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
  title: "Subhangi Dhasmana | Data Engineer & AI Builder",
  description: "Data Engineering and AI Specialist portfolio. Specialized in GCP, BigQuery, Databricks, Spark, ETL Pipelines, and Generative AI Agents (LangGraph, Gemini).",
  keywords: ["Data Engineer", "AI Engineer", "GCP", "Databricks", "Apache Spark", "BigQuery", "LangGraph", "Gemini", "Python", "SQL", "Portfolio"],
  authors: [{ name: "Subhangi Dhasmana" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Script to initialize theme on load and prevent screen flash
  const themeInitScript = `
    (function() {
      const savedTheme = localStorage.getItem('theme') || 'light';
      document.documentElement.setAttribute('data-theme', savedTheme);
    })();
  `;

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
