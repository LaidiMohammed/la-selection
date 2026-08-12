"use client";

import type { ReactNode } from "react";
import { CartProvider } from "@/components/providers/cart-provider";
import { SearchProvider } from "@/components/providers/search-provider";
import { AdminProvider } from "@/components/providers/admin-provider";
import { MobileNavProvider } from "@/components/providers/mobile-nav-provider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <SearchProvider>
      <CartProvider>
        <AdminProvider>
          <MobileNavProvider>{children}</MobileNavProvider>
        </AdminProvider>
      </CartProvider>
    </SearchProvider>
  );
}
