import type { Metadata } from "next";
import { DM_Serif_Display, Manrope, Space_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import "./motion.css";

const manrope = Manrope({ variable: "--font-sans", subsets: ["latin"] });
const editorial = DM_Serif_Display({ variable: "--font-editorial", subsets: ["latin"], weight: "400" });
const spaceMono = Space_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "700"] });

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = host.includes("localhost") ? "http" : "https";
  const base = `${protocol}://${host}`;
  return {
    metadataBase: new URL(base),
    title: "Nipun Mohan — Mobile Architect & Product Engineer",
    description: "I design mobile systems that feel effortless to use and remain dependable at scale.",
    openGraph: {
      title: "Nipun Mohan — Mobile Architect",
      description: "Thoughtful mobile architecture. Beautiful product experiences. Built to last.",
      images: [{ url: `${base}/og.png`, width: 1200, height: 630, alt: "Nipun Mohan — Mobile Architect" }],
      type: "website",
    },
    twitter: { card: "summary_large_image", title: "Nipun Mohan — Mobile Architect", description: "Thoughtful mobile architecture. Beautiful product experiences. Built to last.", images: [`${base}/og.png`] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${manrope.variable} ${editorial.variable} ${spaceMono.variable}`}>{children}</body></html>;
}
