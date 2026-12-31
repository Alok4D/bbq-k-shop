"use client";

import { useState } from "react";
import { Check, Droplets, ShieldCheck, Sparkles, Volume2 } from "lucide-react";
import {
  LP_REVIEWS,
  LP_STATS,
  LP_STEPS,
  LP_VARIANTS,
  getSectionText,
  isSectionEnabled,
} from "./landingTemplateTypes";
import {
  AnnouncementBar,
  LandingCheckoutBlock,
  StarRow,
  TemplateFooter,
} from "./LandingTemplateShared";
import type { LandingTemplateProps } from "./TemplateWireframe";

export default function TemplateModernV2({
  product,
  sections,
  previewMode,
}: LandingTemplateProps) {
  const [selectedVariant, setSelectedVariant] = useState(LP_VARIANTS[0]!);
  const mobile = previewMode === "mobile";

  const hero = getSectionText(sections, "hero");
  const about = getSectionText(sections, "about");
  const howto = getSectionText(sections, "how-to-use");
  const scent = getSectionText(sections, "scent");

  const scrollToCheckout = () => {
    document
      .getElementById("m2-checkout")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full bg-white text-[#292129]">
      <AnnouncementBar />

      {/* Hero */}
      {isSectionEnabled(sections, "hero") && (
        <section className="bg-gradient-to-b from-[#FFF4F9] to-white px-4 pb-12 pt-10 text-center sm:px-8 sm:pt-14">
          <div className="mx-auto max-w-[1060px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF0080]">
              {hero?.eyebrow || `${product.brand} · KOREAN BODY CARE`}
            </p>
            <h1
              className={`mx-auto mt-2.5 max-w-[700px] font-bold leading-[1.12] tracking-tight ${
                mobile ? "text-[30px]" : "text-[34px] sm:text-[50px]"
              }`}
            >
              Deep moisture,{" "}
              <span className="text-[#FF0080]">zero stickiness.</span>
            </h1>
            <p className="mx-auto mt-3 max-w-[560px] text-[13.5px] leading-relaxed text-[#6B616B]">
              {hero?.description ||
                `${product.name} — ${product.variant}. Pure natural moisture with honey and macadamia oil, and a soft fragrance that stays all day.`}
            </p>

            <div className="mt-5 flex flex-col items-center gap-2.5">
              <button
                type="button"
                onClick={scrollToCheckout}
                className="h-[44px] cursor-pointer rounded-full bg-[#FF0080] px-7 text-[13.5px] font-semibold text-white shadow-[0_8px_20px_rgba(255,0,128,0.28)] transition-colors hover:bg-[#E00070]"
              >
                Order Now — ৳{selectedVariant.price.toLocaleString()}
              </button>
              <div className="flex items-center gap-2 text-[12px] text-[#6B616B]">
                <StarRow size={13} />
                <span>4.8 · Loved by 320+ customers</span>
              </div>
            </div>

            {/* Wide Hero Media with floating glass cards */}
            <div className="relative mt-8 overflow-hidden rounded-[22px] bg-[#FFE4EF] shadow-sm">
              <img
                src={product.heroBanner}
                alt={product.name}
                className={`w-full object-cover ${
                  mobile ? "h-[240px]" : "h-[280px] sm:h-[440px]"
                }`}
              />
              {!mobile && (
                <>
                  <div className="absolute left-4 top-4 hidden items-center gap-2 rounded-[12px] bg-white/90 px-3 py-2 text-left shadow-md backdrop-blur-sm sm:flex">
                    <Droplets className="size-4 text-[#FF0080]" />
                    <div>
                      <p className="text-[11px] font-bold text-[#292129]">
                        48-Hour Moisture
                      </p>
                      <p className="text-[10px] text-[#6B616B]">
                        Honey &amp; Macadamia
                      </p>
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4 hidden items-center gap-2 rounded-[12px] bg-white/90 px-3 py-2 text-left shadow-md backdrop-blur-sm sm:flex">
                    <ShieldCheck className="size-4 text-[#FF0080]" />
                    <div>
                      <p className="text-[11px] font-bold text-[#292129]">
                        100% Authentic
                      </p>
                      <p className="text-[10px] text-[#6B616B]">
                        Imported from Korea
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Stats Strip */}
      <section className="px-4 py-4 sm:px-8">
        <div
          className={`mx-auto grid max-w-[1060px] gap-4 rounded-[16px] border border-[#F0E3EA] bg-white px-6 py-5 text-center shadow-sm ${
            mobile ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"
          }`}
        >
          {LP_STATS.map((st) => (
            <div key={st.value}>
              <p className="text-[22px] font-bold text-[#292129] sm:text-[26px]">
                {st.value}
              </p>
              <p className="mt-0.5 text-[11.5px] text-[#6B616B]">{st.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bento About */}
      {isSectionEnabled(sections, "about") && (
        <section className="px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-[1060px]">
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#FFEAF4] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-[#FF0080]">
                {about?.eyebrow || "WHY YOU'LL LOVE IT"}
              </span>
              <h2 className="mt-3 text-[26px] font-bold sm:text-[34px]">
                {about?.heading || "Skincare your body will thank you for"}
              </h2>
              <p className="mx-auto mt-2 max-w-[540px] text-[13px] text-[#6B616B]">
                {about?.description ||
                  "A Korean body lotion made for our weather — deep nourishment from honey and macadamia, in a texture that disappears into your skin."}
              </p>
            </div>

            <div
              className={`mt-8 grid gap-4 ${
                mobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-[1.15fr_1fr]"
              }`}
            >
              {/* Left Big Card */}
              <div className="flex flex-col overflow-hidden rounded-[18px] border border-[#F0E3EA] bg-white p-4">
                <img
                  src={product.heroBanner}
                  alt="Honey & Macadamia nourishment"
                  className="h-[220px] w-full rounded-[12px] object-cover sm:h-[260px]"
                />
                <h3 className="mt-4 text-[18px] font-bold text-[#292129]">
                  Honey &amp; Macadamia nourishment
                </h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#6B616B]">
                  Macadamia oil restores softness while honey locks in all-day
                  hydration without leaving any film on your skin.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Honey Extract", "Macadamia Oil", "White Musk"].map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-[#FFF0F6] px-2.5 py-1 text-[11px] font-medium text-[#FF0080]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right 3 Stacked Cards */}
              <div className="flex flex-col gap-4">
                <div className="rounded-[16px] border border-[#F0E3EA] bg-white p-5">
                  <Droplets className="size-5 text-[#FF0080]" />
                  <h3 className="mt-3 text-[15.5px] font-bold">
                    48-hour deep moisture
                  </h3>
                  <p className="mt-1 text-[12.5px] text-[#6B616B]">
                    One application in the morning keeps skin hydrated till the
                    next day — no reapplying, no dry patches by evening.
                  </p>
                </div>

                <div className="rounded-[16px] border border-[#F0E3EA] bg-white p-5">
                  <Volume2 className="size-5 text-[#FF0080]" />
                  <h3 className="mt-3 text-[15.5px] font-bold">
                    A scent that stays with you
                  </h3>
                  <p className="mt-1 text-[12.5px] text-[#6B616B]">
                    The soft white musk fragrance lingers for hours — fresh and
                    clean, never overpowering.
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 rounded-[16px] bg-[#240B16] p-5 text-white">
                  <div>
                    <p className="text-[15.5px] font-bold">
                      Silky, never sticky
                    </p>
                    <p className="mt-1 text-[12px] text-[#D7C0CC]">
                      Absorbs in under a minute. Wear your clothes right after —
                      no waiting, no marks.
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-[32px] font-bold leading-none text-[#FF0080]">
                      0%
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-wider text-[#D7C0CC]">
                      Stickiness
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* How to Use */}
      {isSectionEnabled(sections, "how-to-use") && (
        <section className="bg-[#FFF5FA] px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-[1060px]">
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF0080]">
                {howto?.eyebrow || "HOW TO USE"}
              </p>
              <h2 className="mt-2 text-[26px] font-bold sm:text-[32px]">
                {howto?.heading || "Glow in four simple steps"}
              </h2>
              <p className="mt-1.5 text-[13px] text-[#6B616B]">
                Two minutes, twice a day. That is all it takes for soft, glowing
                skin.
              </p>
            </div>

            <div
              className={`mt-8 grid gap-4 ${
                mobile
                  ? "grid-cols-1"
                  : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {LP_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-[14px] border border-[#F0E3EA] bg-white p-5"
                >
                  <p className="text-[24px] font-bold text-[#FF0080]/30">
                    {step.number}
                  </p>
                  <h3 className="mt-2 text-[14.5px] font-bold text-[#292129]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-[#6B616B]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      {isSectionEnabled(sections, "testimonials") && (
        <section className="px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-[1060px]">
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF0080]">
                REVIEWS
              </p>
              <h2 className="mt-2 text-[26px] font-bold sm:text-[32px]">
                Loved by 320+ customers
              </h2>
            </div>

            <div
              className={`mt-8 grid gap-4 ${
                mobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-3"
              }`}
            >
              {LP_REVIEWS.map((rev) => (
                <div
                  key={rev.name}
                  className="flex flex-col rounded-[14px] border border-[#EFE3E9] bg-white p-5 shadow-sm"
                >
                  <StarRow size={13} />
                  <p className="mt-3 flex-1 text-[13px] leading-relaxed text-[#4F454F]">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                  <div className="mt-4 flex items-center gap-2.5">
                    <span
                      className="flex size-8 items-center justify-center rounded-full text-[11px] font-bold"
                      style={{
                        backgroundColor: rev.avatarBg,
                        color: rev.avatarText,
                      }}
                    >
                      {rev.initials}
                    </span>
                    <div>
                      <p className="text-[12.5px] font-semibold text-[#292129]">
                        {rev.name}
                      </p>
                      <p className="flex items-center gap-1 text-[11px] text-[#16A34A]">
                        <Check className="size-3" /> Verified Buyer
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Scent Variants */}
      {isSectionEnabled(sections, "scent") && (
        <section className="px-4 pb-14 pt-4 sm:px-8">
          <div className="mx-auto max-w-[1060px]">
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF0080]">
                {scent?.eyebrow || "CHOOSE YOUR SCENT"}
              </p>
              <h2 className="mt-2 text-[26px] font-bold sm:text-[32px]">
                {scent?.heading || "One lotion, four moods"}
              </h2>
            </div>

            <div
              className={`mt-8 grid gap-4 ${
                mobile
                  ? "grid-cols-1"
                  : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {LP_VARIANTS.map((v) => {
                const active = selectedVariant.id === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariant(v)}
                    className={`flex cursor-pointer flex-col rounded-[14px] border p-3.5 text-left transition-all ${
                      active
                        ? "border-[#FF0080] bg-[#FFF8FB] ring-1 ring-[#FF0080]/20"
                        : "border-[#EDE3E8] bg-white hover:border-[#C7B8C1]"
                    }`}
                  >
                    <div
                      className="flex h-[150px] items-center justify-center overflow-hidden rounded-[10px]"
                      style={{ backgroundColor: v.cardBg }}
                    >
                      <img
                        src={v.image}
                        alt={v.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <h3 className="mt-3 text-[14px] font-bold">{v.name}</h3>
                    <p className="text-[11.5px] text-[#6B616B]">{v.subtitle}</p>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-[14.5px] font-bold text-[#292129]">
                        ৳{v.price.toLocaleString()}
                      </span>
                      <span className="text-[11px] text-[#9E8C99] line-through">
                        ৳{v.regularPrice.toLocaleString()}
                      </span>
                    </div>
                    <span
                      className={`mt-2.5 inline-flex items-center gap-1.5 text-[11.5px] font-semibold ${
                        active ? "text-[#FF0080]" : "text-[#6B616B]"
                      }`}
                    >
                      <Sparkles className="size-3.5" />
                      {active ? "Selected" : "Select"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <LandingCheckoutBlock
        id="m2-checkout"
        product={product}
        selectedVariant={selectedVariant}
        mode="two-col"
        showCoupon
      />

      <TemplateFooter />
    </div>
  );
}
