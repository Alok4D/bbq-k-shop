"use client";

import { useEffect, useRef, useState } from "react";
import TopHeader from "@/app/(landing)/_components/TopHeader";
import MainHeader from "@/app/(landing)/_components/MainHeader";
import CategoryNavbar from "@/app/(landing)/_components/CategoryHeader";

export default function SiteHeader() {
  const [compactOnMobile, setCompactOnMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
      const isMobileOrTablet = window.innerWidth < 1024;

      if (!isMobileOrTablet || currentY <= 40) {
        setCompactOnMobile(false);
      } else if (!mobileMenuOpen) {
        const delta = currentY - lastScrollY.current;
        if (delta > 6 && currentY > 90) {
          setCompactOnMobile(true);
        } else if (delta < -6) {
          setCompactOnMobile(false);
        }
      }

      lastScrollY.current = currentY;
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
      if (window.innerWidth >= 1024) {
        setCompactOnMobile(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileMenuOpen]);

  return (
    <div
      style={
        compactOnMobile
          ? { transform: `translateY(-${topBarHeight}px)` }
          : undefined
      }
      className="pointer-events-none sticky top-0 z-40 w-full transition-transform duration-300 ease-out motion-reduce:transition-none lg:pointer-events-auto lg:relative lg:z-40 lg:translate-y-0"
    >
      {/* Top Promo / Track Order Bar: scrolls up off-screen on mobile scroll-down */}
      <div ref={topBarRef} className="pointer-events-auto relative z-10">
        <TopHeader />
      </div>

      {/* Main Navbar: stays pinned right at top of viewport on mobile scroll */}
      <div
        className={`pointer-events-auto relative z-20 bg-white transition-shadow duration-300 ${
          compactOnMobile
            ? "shadow-[0_6px_20px_-12px_rgba(0,0,0,0.35)] lg:shadow-none"
            : ""
        }`}
      >
        <MainHeader onMobileMenuOpenChange={setMobileMenuOpen} />
      </div>

      {/* Category Pill Strip: collapses behind Main Navbar on scroll-down, reveals on scroll-up */}
      <div
        className={`relative z-10 transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none lg:pointer-events-auto lg:z-30 lg:translate-y-0 lg:opacity-100 ${
          compactOnMobile
            ? "pointer-events-none -translate-y-full opacity-0"
            : "pointer-events-auto translate-y-0 opacity-100"
        }`}
      >
        <CategoryNavbar />
      </div>
    </div>
  );
}
