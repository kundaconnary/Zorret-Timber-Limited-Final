import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zorret.com"),
  title: {
    default: "Zorret Timber Limited | Mining, Logistics & Industrial Suppliers Zambia",
    template: "%s | Zorret Timber Limited",
  },
  description:
    "Zorret Timber Limited provides integrated mining supplies, logistics, petroleum products, construction, maintenance, forestry, trading, and consultancy solutions across Zambia.",
  keywords: [
    "Zorret Timber Limited",
    "mining supplies Zambia",
    "logistics Zambia",
    "petroleum products Zambia",
    "construction works Zambia",
    "industrial suppliers Zambia",
    "Copperbelt suppliers",
    "Chingola Zambia logistics",
  ],
  openGraph: {
    title: "Zorret Timber Limited",
    description:
      "Integrated industrial, mining, logistics, petroleum, construction, and supply solutions across Zambia.",
    url: "https://zorret.com",
    siteName: "Zorret Timber Limited",
    locale: "en_ZM",
    type: "website",
    images: [
      {
        url: "/zorret/hero-mining-logistics.png",
        width: 1200,
        height: 630,
        alt: "Zorret Timber industrial mining and logistics operations",
      },
    ],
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
      className={`${inter.variable} ${montserrat.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
