import "./globals.css";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Southeast RE News",
  description: "Aggregated headlines from the outlets you trust.",
  metadataBase: new URL("https://example.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="relative">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(80%_50%_at_50%_0%,_rgba(59,130,246,0.10),_transparent)]" />
          <Header />
          <main className="container py-8">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
