import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://stuepp.github.io/portifolio";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Arthur Cavalcanti (Stuepp) — Software Engineer",
  description:
    "Software Engineer based in Florianópolis, Brazil. Building clean full-stack web products with Next.js, TypeScript, and Python, backed by Computer Science and AI/security research.",
  keywords: [
    "Arthur Cavalcanti",
    "Stuepp",
    "Software Engineer",
    "Next.js",
    "TypeScript",
    "React",
    "Python",
    "Florianópolis",
    "UDESC",
  ],
  authors: [{ name: "Arthur Henrique Cavalcanti", url: "https://github.com/Stuepp" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["pt_BR"],
    url: siteUrl,
    title: "Arthur Cavalcanti (Stuepp) — Software Engineer",
    description:
      "Full-stack Software Engineer in Florianópolis, Brazil. Next.js, TypeScript, React, Python, Linux security & AI research.",
    siteName: "Arthur Cavalcanti — Portfolio",
    images: [
      {
        url: "/avatar-stuepp.webp",
        width: 640,
        height: 640,
        alt: "3D clay character of Arthur Cavalcanti wearing glasses, working on a laptop while drinking chimarrão",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arthur Cavalcanti (Stuepp) — Software Engineer",
    description:
      "Full-stack Software Engineer in Florianópolis, Brazil. Next.js, TypeScript, Python, Linux security & AI research.",
    images: ["/avatar-stuepp.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark"){document.querySelector('meta[name="color-scheme"]').content=s;}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full bg-bg text-text-primary">{children}</body>
    </html>
  );
}
