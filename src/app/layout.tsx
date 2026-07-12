import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ibrahim Allahbuksh — Software Engineer & Data Analyst",
  description:
    "Software engineer and data analyst at Citi. Building AI agents, RAG systems, and full-stack products.",
  metadataBase: new URL("https://ibrahimallahbukhsh.com/"),
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "Ibrahim Allahbuksh — Software Engineer & Data Analyst",
    description:
      "Software engineer and data analyst at Citi. Building AI agents, RAG systems, and full-stack products.",
    type: "website",
    url: "https://ibrahimallahbukhsh.com/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ibrahim Allahbuksh — Software Engineer & Data Analyst",
    description:
      "Software engineer and data analyst at Citi. Building AI agents, RAG systems, and full-stack products.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
