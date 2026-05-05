import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RenewalReady – SaaS Contract Negotiation Prep",
  description: "Analyze SaaS usage data, market pricing, and contract terms to generate negotiation talking points and cost optimization strategies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2118b45c-5ecf-4595-a775-5fab3e0e1090"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
