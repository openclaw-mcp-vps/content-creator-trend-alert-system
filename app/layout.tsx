import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TrendAlert — Get alerts when topics start trending in your niche",
  description: "Monitors social platforms and Google Trends for emerging topics in specific niches. Perfect for YouTubers, bloggers, and social media creators."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="835c1cea-2315-48e3-aef1-d166335698b0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
