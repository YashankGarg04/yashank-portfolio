import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import ChatWidget from "@/components/ChatWidget";
import { portfolio } from "@/data/portfolio";

const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const { profile } = portfolio;

const TITLE = "Yashank Garg — Software Engineering & Applied AI";
const DESC = "MTech CSE student at IIT Mandi building software systems, multilingual NLP, and semantic search pipelines.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: TITLE, template: `%s | ${profile.name}` },
  description: DESC,
  openGraph: { title: TITLE, description: DESC, type: "website", siteName: profile.name },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted">
            © {new Date().getFullYear()} {profile.name}
          </footer>
          <ChatWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}