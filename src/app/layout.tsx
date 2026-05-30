import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Ibrahim Allahbuksh | Portfolio",
  description: "Data analyst and software engineer at Citi. Projects in AI agents, RAG, NLP, and full-stack development.",
  openGraph: {
    title: "Ibrahim Allahbuksh | Portfolio",
    description: "Data analyst and software engineer at Citi. Projects in AI agents, RAG, NLP, and full-stack development.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Ibrahim Allahbuksh | Portfolio",
    description: "Data analyst and software engineer at Citi. Projects in AI agents, RAG, NLP, and full-stack development.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
