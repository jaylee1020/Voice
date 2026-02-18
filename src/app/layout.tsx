import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tiro – Focus on the conversation, not note-taking",
  description:
    "Tiro uses real-time AI to transcribe and summarize your meetings, interviews, and lectures so you can stay fully present in the conversation.",
  keywords: [
    "meeting notes",
    "AI transcription",
    "real-time transcription",
    "meeting summary",
    "voice to text",
    "AI meeting assistant",
  ],
  openGraph: {
    title: "Tiro – AI Meeting Notes",
    description: "Focus on the conversation, not note-taking",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased min-h-screen"
        style={{ background: "var(--background)", color: "var(--foreground)" }}
      >
        {children}
      </body>
    </html>
  );
}
