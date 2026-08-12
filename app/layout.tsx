import type { Metadata, Viewport } from "next";
import { Inter, Oswald } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { MobileDock } from "@/components/layout/mobile-dock";
import { SearchOverlay } from "@/components/layout/search-overlay";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { AdminWidget } from "@/components/admin/admin-widget";
import { AppProviders } from "@/components/providers/app-providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "LA SÉLECTION — BE SELECTED | Premium Football Store",
    template: "%s | LA SÉLECTION",
  },
  description:
    "The selection for players who refuse to be ordinary. Premium football boots, match kits and training gear from Nike, Adidas, Puma and New Balance.",
  keywords: ["football", "soccer", "boots", "kits", "La Sélection", "Nike", "Adidas", "Puma"],
  openGraph: {
    title: "LA SÉLECTION — BE SELECTED",
    description: "Premium football store. Boots, kits and training gear for the chosen few.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      <body className="bg-ink-950 text-white">
        <AppProviders>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-ink-950"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <SearchOverlay />
          <CartDrawer />
          <AdminWidget />
          <MobileDock />
        </AppProviders>
      </body>
    </html>
  );
}
