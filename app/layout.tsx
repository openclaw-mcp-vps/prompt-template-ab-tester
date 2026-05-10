import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prompt A/B Tester — Split Test AI Prompts with Cost Tracking",
  description: "Split test different prompt versions, track performance metrics and token costs side-by-side. Built for AI product teams and prompt engineers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3efb8ac4-4fc0-47a8-905d-124c267e31ce"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
