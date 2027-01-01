"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { Provider } from "react-redux";
import { makeStore, type AppStore } from "@/store";
import FloatingCartWidget from "@/components/cart/FloatingCartWidget";
import MobileBottomNav from "@/components/layout/MobileBottomNav";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDashboard =
    (pathname?.startsWith("/dashboard") ||
      pathname?.startsWith("/user-dashboard")) ??
    false;
  const storeRef = useRef<AppStore | undefined>(undefined);
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  return (
    <Provider store={storeRef.current}>
      <div className={isDashboard ? undefined : "pb-[72px] md:pb-0"}>
        {children}
      </div>
      {!isDashboard && (
        <>
          <FloatingCartWidget />
          <MobileBottomNav />
        </>
      )}
    </Provider>
  );
}
