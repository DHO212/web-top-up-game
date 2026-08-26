import type { Metadata } from "next";
import "./globals.css";

// Base path is injected at build time so the deployed site resolves assets
// correctly whether hosted at the apex domain or under a project page.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const siteUrl = `https://rerate.id`;
const canonical = basePath ? `${siteUrl}${basePath}` : siteUrl;

export const metadata: Metadata = {
  title: "ReRate - Top Up Game dalam Hitungan Detik",
  description:
    "Top up Mobile Legends, Free Fire, PUBG Mobile, Genshin Impact, dan 60+ game lain. Pembayaran QRIS, DANA, OVO, GoPay. Proses rata-rata 12 detik.",
  metadataBase: new URL(canonical),
  openGraph: {
    title: "ReRate - Top Up Game dalam Hitungan Detik",
    description:
      "Top up Mobile Legends, Free Fire, PUBG Mobile, Genshin Impact, dan 60+ game lain.",
    url: canonical,
    siteName: "ReRate",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="dark">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body className="min-h-[100dvh] antialiased">{children}</body>
    </html>
  );
}
