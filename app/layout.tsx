import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeCanvas — Turn logic into visual understanding",
  description:
    "AI-powered platform that explains coding problems and animates code execution with beautiful visualizations.",
  keywords: ["code visualization", "algorithm animation", "AI code explainer", "leetcode visualizer"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#050810] text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}
