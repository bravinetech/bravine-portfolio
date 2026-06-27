import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/lib/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fullTitle = `${profile.name} — ${profile.roles.join(" | ")}`;

export const metadata: Metadata = {
  title: fullTitle,
  description: profile.tagline,
  keywords: [
    profile.name,
    ...profile.roles,
    "portfolio",
    "software developer",
    "Kenya",
  ],
  openGraph: {
    title: fullTitle,
    description: profile.tagline,
    type: "website",
  },
};

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    if (stored !== 'light') {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
