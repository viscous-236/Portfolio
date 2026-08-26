import type { Metadata } from "next";
import { Chakra_Petch, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const chakraPetch = Chakra_Petch({
  variable: "--font-chakra-petch",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Vaibhav Goyal — Engineer",
  description:
    "Full-stack and backend engineer — distributed systems, AI agents, RAG pipelines, and Uniswap v4 smart contracts. 2× hackathon winner.",
  keywords: [
    "Vaibhav Goyal",
    "full-stack engineer",
    "distributed systems",
    "AI agents",
    "smart contracts",
    "Next.js",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${chakraPetch.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
