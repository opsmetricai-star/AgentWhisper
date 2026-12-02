import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/inter";
import "@fontsource/dm-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "AgentWhisper | The AI operating system for customer experience", template: "%s | AgentWhisper" },
  description: "AI agents, real-time agent assistance and conversation intelligence on one platform.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
