import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_CONFIG } from "@/src/data/site-config";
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

export const viewport: Viewport = {
  themeColor: "#00A859",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.legalName} (${SITE_CONFIG.brandName}) | Web, Mobile & Windows App Agency`,
    template: `%s | ${SITE_CONFIG.legalName}`,
  },
  description:
    "HexaDev Solutions (HexaDev) builds high-speed web applications, iOS & Android mobile apps, Windows desktop software, graphic design systems, and video editing with fast delivery and 24×7 support.",
  keywords: [...SITE_CONFIG.keywords],
  authors: [{ name: SITE_CONFIG.legalName, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.legalName,
  publisher: SITE_CONFIG.legalName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_CONFIG.legalName,
    title: `${SITE_CONFIG.legalName} — ${SITE_CONFIG.tagline}`,
    description:
      "Web development, mobile application development, Windows desktop software, graphic designing, and video editing engineered for scale.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.legalName} | Web, Mobile & Creative Software Agency`,
    description:
      "Create the creativity with HexaDev Solutions: Unique Craft, Fast Delivery, and 24×7 Support.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} min-h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#0F1C20] text-[#F4F8F7]">
        {children}
      </body>
    </html>
  );
}
