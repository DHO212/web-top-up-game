import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReRate - Top Up Game dalam Hitungan Detik",
  description:
    "Top up Mobile Legends, Free Fire, PUBG Mobile, Genshin Impact, dan 60+ game lain. Pembayaran QRIS, DANA, OVO, GoPay. Proses rata-rata 12 detik.",
  metadataBase: new URL("https://rerate.id"),
  openGraph: {
    title: "ReRate - Top Up Game dalam Hitungan Detik",
    description:
      "Top up Mobile Legends, Free Fire, PUBG Mobile, Genshin Impact, dan 60+ game lain.",
    url: "https://rerate.id",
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
      <body className="min-h-[100dvh] antialiased">{children}</body>
    </html>
  );
}
