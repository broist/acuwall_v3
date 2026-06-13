import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "AcuWall - Könnyűszerkezetes szendvicspanel épületek kulcsrakészen",
  description:
    "Az AcuWall könnyűszerkezetes szendvicspanel épületek generálkivitelezését vállalja az alapozástól a kulcsátadásig, átlátható folyamattal és teljes projektkoordinációval.",
  keywords:
    "könnyűszerkezetes épület, szendvicspanel, generálkivitelezés, kulcsrakész garázs, tároló, nyaraló, családi ház, acélváz, Debrecen, Újlengyel",
  authors: [{ name: "AcuWall" }],
  openGraph: {
    title: "AcuWall - Kulcsrakész szendvicspanel épületek",
    description:
      "Egy felelős, egy szerződés, egy kész épület: garázsok, tárolók, nyaralók és lakóházak generálkivitelezése.",
    locale: "hu_HU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu">
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
