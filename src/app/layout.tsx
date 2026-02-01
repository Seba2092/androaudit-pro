import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AnalysisProvider } from "@/context/AnalysisContext";
import GoogleTranslate from "@/components/GoogleTranslate";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AndroAudit Pro",
  description: "Advanced Android Security Auditing Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-dark-bg text-foreground selection:bg-neon-blue selection:text-black font-sans`}
      >
        <div className="flex flex-col min-h-screen relative overflow-hidden">
          {/* Background decorative glows (simpler for performance) */}
          <div className="absolute top-[-20%] left-[-20%] w-[50%] h-[50%] bg-neon-blue/5 rounded-full blur-[120px] -z-10 pointer-events-none animate-pulse-slow"></div>
          <div className="absolute bottom-[-20%] right-[-20%] w-[50%] h-[50%] bg-neon-purple/5 rounded-full blur-[120px] -z-10 pointer-events-none animate-pulse-slow delay-1000"></div>

          <main className="flex-1 relative z-10">
            <AnalysisProvider>
              {children}
            </AnalysisProvider>
          </main>

          <GoogleTranslate />
        </div>
      </body>
    </html>
  );
}
