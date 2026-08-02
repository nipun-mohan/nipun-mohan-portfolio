import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import "./motion.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = host.includes("localhost") ? "http" : "https";
  const base = `${protocol}://${host}`;
  return {
    metadataBase: new URL(base),
    title: "Nipun Mohan — Mobile Architect",
    description: "Mobile Architect and Staff Engineer building reliable Android, iOS, React Native, and Flutter products at scale.",
    openGraph: {
      title: "Nipun Mohan — Mobile Architect",
      description: "14 years of engineering mobile products that move at scale.",
      images: [{ url: `${base}/og.png`, width: 1200, height: 630, alt: "Nipun Mohan — Mobile Architect" }],
      type: "website",
    },
    twitter: { card: "summary_large_image", title: "Nipun Mohan — Mobile Architect", description: "14 years of engineering mobile products that move at scale.", images: [`${base}/og.png`] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
