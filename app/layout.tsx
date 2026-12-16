import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "next-themes";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { site, socials } from "@/lib/data";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: "Assaf Elovic",
  url: site.url,
  image: `${site.url}${site.portrait}`,
  description: site.description,
  jobTitle: "Founder",
  worksFor: { "@type": "Organization", name: "Ora", url: "https://ora.ai" },
  knowsAbout: [
    "AI agents",
    "Agent experience",
    "Deep research agents",
    "Search for AI agents",
  ],
  sameAs: socials.map((s) => s.href),
  "@reverse": {
    creator: {
      "@type": "SoftwareApplication",
      "@id": "https://gptr.dev/#software",
      name: "GPT Researcher",
      url: "https://gptr.dev",
    },
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s · Assaf Elovic",
  },
  description: site.description,
  authors: [{ name: "Assaf Elovic", url: site.url }],
  creator: "Assaf Elovic",
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@assaf_elovic",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrains.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="light">
          <main className="mx-auto max-w-[788px] px-5 pb-16 pt-7 sm:px-6 sm:pt-14">
            <Nav />
            {children}
            <Footer />
          </main>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
