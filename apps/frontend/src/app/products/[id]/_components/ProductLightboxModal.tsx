"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Search,
  Share2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

interface ProductLightboxModalProps {
  open: boolean;
  images: string[];
  title: string;
  initialIndex: number;
  onClose: () => void;
}

export default function ProductLightboxModal({
  open,
  images,
  title,
  initialIndex,
  onClose,
}: ProductLightboxModalProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [zoomScale, setZoomScale] = useState(1);
  const [panOrigin, setPanOrigin] = useState({ x: 50, y: 50 });
  const [showThumbs, setShowThumbs] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const isZoomed = zoomScale > 1;

  const handleClose = useCallback(() => {
    setIsPlaying(false);
    setZoomScale(1);
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    if (typeof window !== "undefined" && window.location.hash.startsWith("#images-")) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    }
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    setActiveIndex(initialIndex);
    setZoomScale(1);
    setPanOrigin({ x: 50, y: 50 });
    setIsPlaying(false);
  }, [initialIndex, open]);

  // Sync URL hash like Fancybox (#images-1)
  useEffect(() => {
    if (!open || typeof window === "undefined") return;
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}#images-${activeIndex + 1}`,
    );
  }, [open, activeIndex]);

  // Lock body scroll & keyboard navigation
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      } else if (e.key === "ArrowLeft") {
        setZoomScale(1);
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      } else if (e.key === "ArrowRight") {
        setZoomScale(1);
        setActiveIndex((prev) => (prev + 1) % images.length);
      }
    };

    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("fullscreenchange", handleFsChange);
    };
  }, [open, images.length, handleClose]);

  // Slideshow auto-play
  useEffect(() => {
    if (!open || !isPlaying || images.length <= 1) return;
    const timer = setInterval(() => {
      setZoomScale(1);
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [open, isPlaying, images.length]);

  if (!open) return null;

  const currentSrc = images[activeIndex] ?? images[0]!;

  const updateOriginFromEvent = (clientX: number, clientY: number, el: HTMLDivElement) => {
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100));
    setPanOrigin({ x, y });
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    updateOriginFromEvent(e.clientX, e.clientY, e.currentTarget);
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) {
      updateOriginFromEvent(e.clientX, e.clientY, e.currentTarget);
      setZoomScale(2.2);
    } else {
      setZoomScale(1);
    }
  };

  const handleStageWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    updateOriginFromEvent(e.clientX, e.clientY, e.currentTarget);
    setZoomScale((prev) => {
      const next = e.deltaY < 0 ? prev + 0.35 : prev - 0.35;
      return Math.min(3, Math.max(1, Number(next.toFixed(2))));
    });
  };

  const handleToggleFullscreen = () => {
    if (!dialogRef.current) return;
    if (!document.fullscreenElement) {
      dialogRef.current.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const handleShare = () => {
    if (typeof window === "undefined") return;
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title, url }).catch(() => {});
      return;
    }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 1800);
    }
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} fullscreen gallery`}
      className="fixed inset-0 z-[100] flex flex-col bg-[#1E1E1E]/90 text-white md:flex-row"
    >
      {/* Left / Main Lightbox Stage */}
      <div className="relative flex flex-1 flex-col overflow-hidden">
        {/* Top Bar: Counter Left + 6 Fancybox Toolbar Controls Right */}
        <div className="relative z-20 flex items-center justify-between">
          <div className="px-4 py-3 text-[13px] font-normal tracking-wide text-[#EEEEEE] sm:px-5">
            {activeIndex + 1} / {images.length}
          </div>

          <div className="flex items-center bg-[#1E1E1E]/60">
            {/* 1. Zoom In / Out */}
            <button
              type="button"
              onClick={() => setZoomScale((z) => (z > 1 ? 1 : 2.2))}
              title={isZoomed ? "Zoom out" : "Zoom in"}
              aria-label={isZoomed ? "Zoom out" : "Zoom in"}
              className="flex size-[44px] cursor-pointer items-center justify-center text-[#CCCCCC] transition-colors hover:bg-black/30 hover:text-white"
            >
              {isZoomed ? (
                <ZoomOut className="size-[18px]" strokeWidth={1.8} />
              ) : (
                <ZoomIn className="size-[18px]" strokeWidth={1.8} />
              )}
            </button>

            {/* 2. Share Link */}
            <button
              type="button"
              onClick={handleShare}
              title="Share"
              aria-label="Share image link"
              className="flex size-[44px] cursor-pointer items-center justify-center text-[#CCCCCC] transition-colors hover:bg-black/30 hover:text-white"
            >
              {copiedShare ? (
                <Check className="size-[18px] text-[#FF0080]" strokeWidth={2} />
              ) : (
                <Share2 className="size-[18px]" strokeWidth={1.8} />
              )}
            </button>

            {/* 3. Slideshow Play / Pause */}
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              title={isPlaying ? "Pause slideshow" : "Start slideshow"}
              aria-label={isPlaying ? "Pause slideshow" : "Start slideshow"}
              className={`flex size-[44px] cursor-pointer items-center justify-center transition-colors hover:bg-black/30 hover:text-white ${
                isPlaying ? "text-[#FF0080]" : "text-[#CCCCCC]"
              }`}
            >
              {isPlaying ? (
                <Pause className="size-[17px] fill-current" strokeWidth={1.8} />
              ) : (
                <Play className="size-[17px] fill-current" strokeWidth={1.8} />
              )}
            </button>

            {/* 4. Fullscreen */}
            <button
              type="button"
              onClick={handleToggleFullscreen}
              title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
              aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
              className="hidden size-[44px] cursor-pointer items-center justify-center text-[#CCCCCC] transition-colors hover:bg-black/30 hover:text-white sm:flex"
            >
              {isFullscreen ? (
                <Minimize2 className="size-[18px]" strokeWidth={1.8} />
              ) : (
                <Maximize2 className="size-[18px]" strokeWidth={1.8} />
              )}
            </button>

            {/* 5. Toggle Thumbnail Grid Sidebar */}
            <button
              type="button"
              onClick={() => setShowThumbs((s) => !s)}
              title="Thumbnails"
              aria-label="Toggle thumbnails"
              className={`flex size-[44px] cursor-pointer items-center justify-center transition-colors hover:bg-black/30 hover:text-white ${
                showThumbs ? "text-white" : "text-[#CCCCCC]"
              }`}
            >
              <LayoutGrid className="size-[18px]" strokeWidth={1.8} />
            </button>

            {/* 6. Close */}
            <button
              type="button"
              onClick={handleClose}
              title="Close (Esc)"
              aria-label="Close gallery"
              className="flex size-[44px] cursor-pointer items-center justify-center text-[#CCCCCC] transition-colors hover:bg-[#FF0080] hover:text-white"
            >
              <X className="size-[20px]" strokeWidth={1.8} />
            </button>
          </div>
        </div>

        {/* Share copied feedback toast */}
        {copiedShare && (
          <div className="pointer-events-none absolute top-14 right-4 z-30 rounded-full bg-[#290D1A] px-3.5 py-1.5 text-[12px] font-medium text-white shadow-lg">
            Link copied!
          </div>
        )}

        {/* Main Image Viewport (Click to Zoom In/Out, Mouse Move / Wheel to Pan & Scale) */}
        <div
          onClick={handleStageClick}
          onMouseMove={handleStageMouseMove}
          onWheel={handleStageWheel}
          className={`relative mx-auto flex w-full flex-1 items-center justify-center overflow-hidden px-14 pb-8 pt-2 sm:px-20 ${
            isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
          }`}
        >
          <div
            style={{
              transformOrigin: `${panOrigin.x}% ${panOrigin.y}%`,
              transform: `scale(${zoomScale})`,
            }}
            className={`relative aspect-[4/4.6] h-full max-h-[82vh] max-w-[90%] overflow-hidden bg-white shadow-2xl ${
              isZoomed
                ? "transition-transform duration-100 ease-out"
                : "transition-transform duration-300 ease-out"
            }`}
          >
            <Image
              src={currentSrc}
              alt={`${title} enlarged view`}
              fill
              sizes="90vw"
              className="pointer-events-none object-contain p-4 select-none sm:p-8"
              priority
              draggable={false}
            />
          </div>

          {/* Subtle Zoom Indicator when zoomed */}
          {isZoomed && (
            <div className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-[11.5px] text-white/90">
              <Search className="size-3.5" />
              <span>{Math.round(zoomScale * 100)}% · Click to reset</span>
            </div>
          )}
        </div>

        {/* Left & Right Square Arrow Buttons matching Fancybox */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setZoomScale(1);
                setActiveIndex(
                  (prev) => (prev - 1 + images.length) % images.length,
                );
              }}
              aria-label="Previous image"
              className="absolute top-1/2 left-2 z-20 flex size-[40px] -translate-y-1/2 cursor-pointer items-center justify-center bg-[#1E1E1E]/60 text-[#CCCCCC] transition-colors hover:bg-[#1E1E1E]/90 hover:text-white sm:left-3"
            >
              <ArrowLeft className="size-5" strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setZoomScale(1);
                setActiveIndex((prev) => (prev + 1) % images.length);
              }}
              aria-label="Next image"
              className="absolute top-1/2 right-2 z-20 flex size-[40px] -translate-y-1/2 cursor-pointer items-center justify-center bg-[#1E1E1E]/60 text-[#CCCCCC] transition-colors hover:bg-[#1E1E1E]/90 hover:text-white sm:right-3"
            >
              <ArrowRight className="size-5" strokeWidth={1.8} />
            </button>
          </>
        )}
      </div>

      {/* Right Light-Grey 2-Column Thumbnail Sidebar matching Fancybox (#EEEEEE + 4px #FF0080 border) */}
      {showThumbs && (
        <aside className="shrink-0 overflow-y-auto bg-[#EEEEEE] p-1 md:w-[216px]">
          <div className="flex gap-1.5 overflow-x-auto md:grid md:grid-cols-2 md:gap-1">
            {images.map((src, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={`${src}-lb-${idx}`}
                  type="button"
                  onClick={() => {
                    setZoomScale(1);
                    setActiveIndex(idx);
                  }}
                  aria-label={`Select image ${idx + 1}`}
                  className={`relative aspect-[4/4.6] w-[72px] shrink-0 cursor-pointer overflow-hidden bg-white transition-all md:w-full ${
                    active
                      ? "border-[4px] border-[#FF0080]"
                      : "border border-[#DDDDDD] opacity-85 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`${title} thumb ${idx + 1}`}
                    fill
                    sizes="110px"
                    className="object-contain p-1.5"
                  />
                </button>
              );
            })}
          </div>
        </aside>
      )}
    </div>
  );
}
