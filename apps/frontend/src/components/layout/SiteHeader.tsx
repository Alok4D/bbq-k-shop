"use client";

import { useEffect, useRef, useState } from "react";
import TopHeader from "@/app/(landing)/_components/TopHeader";
import MainHeader from "@/app/(landing)/_components/MainHeader";
import CategoryNavbar from "@/app/(landing)/_components/CategoryHeader";

export default function SiteHeader() {
  const [compactOnScroll, setCompactOnScroll] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [topBarHeight, setTopBarHeight] = useState(32);
  const lastScrollY = useRef(0);
  const topBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const measureTopBar = () => {
      if (topBarRef.current) {
        setTopBarHeight(topBarRef.current.offsetHeight);
      }
    };
    measureTopBar();
    lastScrollY.current = window.scrollY;

    let ticking = false;
    const updateOnScroll = () => {
      const currentY = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      // Ignore iOS/Android elastic overscroll bounce at top or bottom
      if (currentY < 0 || (maxScroll > 0 && currentY > maxScroll)) {
        ticking = false;
        return;
      }

      if (currentY <= 40) {
        setCompactOnScroll(false);
        lastScrollY.current = currentY;
      } else if (!mobileMenuOpen && !megaMenuOpen) {
        const delta = currentY - lastScrollY.current;
        if (delta > 18 && currentY > 120) {
          setCompactOnScroll(true);
          lastScrollY.current = currentY;
        } else if (delta < -18) {
          setCompactOnScroll(false);
          lastScrollY.current = currentY;
        }
      }

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    };

    const handleResize = () => {
      measureTopBar();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileMenuOpen, megaMenuOpen]);

  const isCollapsed = compactOnScroll && !megaMenuOpen && !mobileMenuOpen;

  return (
    <div
      style={
        isCollapsed
          ? { transform: `translateY(-${topBarHeight}px)` }
          : undefined
      }
      className="pointer-events-none sticky top-0 z-40 w-full transition-transform duration-300 ease-out motion-reduce:transition-none"
    >
      {/* Top Promo / Track Order Bar: scrolls up off-screen on scroll-down */}
      <div ref={topBarRef} className="pointer-events-auto relative z-10">
        <TopHeader />
      </div>

      {/* Main Navbar: stays pinned right at top of viewport on both mobile and desktop scroll */}
      <div
        className={`pointer-events-auto relative z-20 bg-white transition-shadow duration-300 ${
          isCollapsed
            ? "shadow-[0_6px_20px_-12px_rgba(0,0,0,0.35)]"
            : ""
        }`}
      >
        <MainHeader onMobileMenuOpenChange={setMobileMenuOpen} />
      </div>

      {/* Category Pill Strip: stays pinned while a mega menu is open so landing page can scroll smoothly underneath */}
      <div
        className={`relative z-10 transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none ${
          isCollapsed
            ? "pointer-events-none -translate-y-full opacity-0"
            : "pointer-events-auto translate-y-0 opacity-100"
        }`}
      >
        <CategoryNavbar onDropdownOpenChange={setMegaMenuOpen} />
      </div>
    </div>
  );
}
