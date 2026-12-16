import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/siteUrl";
import { CardGlow } from "@/components/layout/CardGlow";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const title = `${site.name} | ${site.role}`;
const description =
  "Portfolio of Koshika Rakumar, a Computer Science and Engineering undergraduate at the University of Moratuwa interested in machine learning, data science and backend development.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name, url: site.github }],
  keywords: [
    "Koshika Rakumar",
    "Computer Science and Engineering",
    "University of Moratuwa",
    "Machine Learning",
    "Data Science",
    "Backend Development",
    "Portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    siteName: `${site.name} Portfolio`,
    locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1020",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-background font-sans text-foreground antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <CardGlow />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}