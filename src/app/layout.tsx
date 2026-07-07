import type { Metadata } from "next";
import "./globals.css";

// Fonts are loaded via a stylesheet link (below) rather than next/font/google,
// so the production build never depends on reaching fonts.googleapis.com at
// build time. CSS variables carry the same names the design tokens expect,
// with system-font fallbacks defined in globals.css.
export const metadata: Metadata = {
  title: "Ledger — Sales Dashboard",
  description:
    "A sales analytics dashboard built with Next.js 15, TypeScript, Tailwind CSS and Recharts, following atomic design principles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
