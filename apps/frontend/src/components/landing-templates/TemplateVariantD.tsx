"use client";

import { useState } from "react";
import {
  Check,
  Droplets,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import {
  LP_REVIEWS,
  LP_STEPS,
  LP_VARIANTS,
  getSectionText,
  isSectionEnabled,
} from "./landingTemplateTypes";
import {
  AnnouncementBar,
  FaqAccordionList,
  LandingCheckoutBlock,
  StarRow,
  TemplateFooter,
} from "./LandingTemplateShared";
import type { LandingTemplateProps } from "./TemplateWireframe";

export default function TemplateVariantD({
  product,
  sections,
  previewMode,
}: LandingTemplateProps) {
  const [selectedVariant, setSelectedVariant] = useState(LP_VARIANTS[0]!);
  const [activeThumb, setActiveThumb] = useState(0);
  const [heroQty, setHeroQty] = useState(1);
  const mobile = previewMode === "mobile";

  const gallery = [
    product.heroBanner,
    LP_VARIANTS[0]!.image,
    LP_VARIANTS[1]!.image,
    LP_VARIANTS[3]!.image,
  ];
  const about = getSectionText(sections, "about");

  const scrollToCheckout = () => {
    document
      .getElementById("vd-checkout")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full bg-white text-[#292129]">
      <AnnouncementBar />

      {/* E-Commerce Gallery PDP Hero */}
      {isSectionEnabled(sections, "hero") && (
        <section className="px-4 py-10 sm:px-8 sm:py-14">
          <div
            className={`mx-auto grid max-w-[1100px] items-start gap-8 ${
              mobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-2"
            }`}
          >
            {/* Left Gallery */}
            <div>
              <div className="overflow-hidden rounded-[18px] bg-[#FFE4EF]">
                <img
                  src={gallery[activeThumb] ?? product.heroBanner}
                  alt={product.name}
                  className="h-[300px] w-full object-cover sm:h-[380px]"
                />
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2.5">
                {gallery.map((src, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveThumb(idx)}
                    className={`overflow-hidden rounded-[10px] border-2 bg-[#FFF4F8] cursor-pointer ${
                      activeThumb === idx
                        ? "border-[#FF0080]"
                        : "border-transparent hover:border-[#DFD2D9]"
                    }`}
                  >
                    <img
                      src={src}
                      alt={`Thumb ${idx + 1}`}
                      className="h-[66px] w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Buy Box */}
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                <span className="uppercase tracking-wider text-[#FF0080]">
                  {product.brand}
                </span>
                <span className="rounded-full bg-[#EAFBF0] px-2.5 py-0.5 text-[#15803D]">
                  100% Original
                </span>
              </div>
              <h1
                className={`mt-2 font-bold leading-tight tracking-tight ${
                  mobile ? "text-[24px]" : "text-[28px] sm:text-[34px]"
                }`}
              >
                {product.name} — {selectedVariant.name}, 500 ml
              </h1>
              <div className="mt-2.5 flex items-center gap-2 text-[12px] text-[#6B616B]">
                <StarRow size={13} />
                <span className="font-semibold text-[#292129]">4.8</span>
                <span>· 320+ reviews</span>
              </div>

              <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
                <span className="text-[28px] font-bold">
                  ৳{selectedVariant.price.toLocaleString()}
                </span>
                <span className="text-[15px] text-[#9E8C99] line-through">
                  ৳{selectedVariant.regularPrice.toLocaleString()}
                </span>
                <span className="rounded-full bg-[#EAFBF0] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
                  SAVE ৳
                  {(
                    selectedVariant.regularPrice - selectedVariant.price
                  ).toLocaleString()}
                </span>
              </div>

              {/* Scent pills */}
              <div className="mt-5">
                <p className="text-[12px] font-semibold text-[#292129]">
                  Choose your scent
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {LP_VARIANTS.map((v) => {
                    const active = selectedVariant.id === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariant(v)}
                        className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                          active
                            ? "border-[#FF0080] bg-[#FFF0F6] text-[#FF0080]"
                            : "border-[#DFD2D9] bg-white text-[#4F454F] hover:border-[#FF0080]"
                        }`}
                      >
                        {v.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Qty + Order CTA */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <div className="inline-flex h-[44px] items-center gap-3 rounded-full border border-[#DFD2D9] px-3">
                  <button
                    type="button"
                    onClick={() => setHeroQty((q) => Math.max(1, q - 1))}
                    className="cursor-pointer hover:text-[#FF0080]"
                  >
                    <Minus className="size-3.5" />
                  </button>
                  <span className="min-w-[18px] text-center text-[13px] font-semibold">
                    {heroQty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setHeroQty((q) => q + 1)}
                    className="cursor-pointer hover:text-[#FF0080]"
                  >
                    <Plus className="size-3.5" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={scrollToCheckout}
                  className="h-[44px] flex-1 cursor-pointer rounded-full bg-[#FF0080] px-6 text-[13.5px] font-semibold text-white hover:bg-[#E00070]"
                >
                  Order Now — ৳
                  {(selectedVariant.price * heroQty).toLocaleString()}
                </button>
              </div>

              <ul className="mt-5 space-y-2 text-[12.5px] text-[#4F454F]">
                {[
                  "48-hour deep moisture, zero stickiness",
                  "Original Korean product, sealed pack",
                  "Cash on Delivery — pay on your door",
                  "7-day easy return for damaged items",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="size-4 text-[#FF0080]" /> {t}
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-[12px] border border-[#F2DFE7] bg-[#FFF5FA] px-4 py-3 text-[12px]">
                <p className="font-semibold text-[#292129]">
                  Order today, get it tomorrow inside Dhaka
                </p>
                <p className="text-[#6B616B]">
                  Outside Dhaka 3–4 working days · Delivery ৳60 / ৳120
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Trust Icons Strip */}
      <section className="border-y border-[#F2E8ED] bg-[#FDFBFC] px-4 py-4 sm:px-8">
        <div
          className={`mx-auto grid max-w-[1100px] gap-3 text-center text-[12px] font-medium text-[#4F454F] ${
            mobile ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"
          }`}
        >
          {[
            { Icon: ShieldCheck, label: "100% Authentic" },
            { Icon: Truck, label: "Nationwide Delivery" },
            { Icon: RotateCcw, label: "7-Day Easy Return" },
            { Icon: Check, label: "Sealed Original Pack" },
          ].map(({ Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center justify-center gap-1.5"
            >
              <Icon className="size-4 text-[#FF0080]" /> {label}
            </span>
          ))}
        </div>
      </section>

      {/* 3 Feature Cards + Wide Banner */}
      {isSectionEnabled(sections, "about") && (
        <section className="px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-[1060px]">
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF0080]">
                {about?.eyebrow || "WHY YOU'LL LOVE IT"}
              </p>
              <h2 className="mt-2 text-[26px] font-bold sm:text-[32px]">
                {about?.heading || "Skincare your body will thank you for"}
              </h2>
            </div>

            <div
              className={`mt-8 grid gap-4 ${
                mobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-3"
              }`}
            >
              {[
                {
                  Icon: Droplets,
                  title: "48-hour deep moisture",
                  desc: "One application in the morning keeps skin hydrated till the next day.",
                },
                {
                  Icon: Sparkles,
                  title: "A scent that stays with you",
                  desc: "Soft white musk fragrance lingers for hours — fresh, never overpowering.",
                },
                {
                  Icon: ShieldCheck,
                  title: "Silky, never sticky",
                  desc: "Absorbs in under a minute. Wear clothes right after — zero greasy film.",
                },
              ].map(({ Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-[14px] border border-[#EFE3E9] bg-white p-5"
                >
                  <span className="flex size-9 items-center justify-center rounded-[10px] bg-[#FFF0F6] text-[#FF0080]">
                    <Icon className="size-4" />
                  </span>
                  <h3 className="mt-3 text-[14.5px] font-bold">{title}</h3>
                  <p className="mt-1 text-[12px] text-[#6B616B]">{desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 overflow-hidden rounded-[20px] bg-[#FFE4EF] shadow-sm">
              <img
                src={product.heroBanner}
                alt="Lifestyle showcase"
                className={`w-full object-cover ${
                  mobile ? "h-[240px]" : "h-[280px] sm:h-[400px]"
                }`}
              />
            </div>
          </div>
        </section>
      )}

      {/* How to Use */}
      {isSectionEnabled(sections, "how-to-use") && (
        <section className="bg-[#FFF0F6] px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-[1060px]">
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF0080]">
                HOW TO USE
              </p>
              <h2 className="mt-2 text-[26px] font-bold sm:text-[32px]">
                Four steps to softer skin
              </h2>
            </div>
            <div
              className={`mt-8 grid gap-4 ${
                mobile
                  ? "grid-cols-1"
                  : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {LP_STEPS.map((st) => (
                <div
                  key={st.number}
                  className="rounded-[14px] border border-[#F2DFE7] bg-white p-5"
                >
                  <p className="text-[22px] font-bold text-[#FF0080]/30">
                    {st.number}
                  </p>
                  <h3 className="mt-2 text-[14.5px] font-bold">{st.title}</h3>
                  <p className="mt-1 text-[12px] text-[#6B616B]">
                    {st.description}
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
                LOVED BY CUSTOMERS
              </p>
              <h2 className="mt-2 text-[26px] font-bold sm:text-[32px]">
                Real reviews, real results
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
                  className="rounded-[14px] border border-[#EFE3E9] bg-white p-5"
                >
                  <StarRow size={13} />
                  <p className="mt-3 text-[13px] leading-relaxed text-[#4F454F]">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                  <p className="mt-4 text-[12.5px] font-semibold text-[#292129]">
                    {rev.name}{" "}
                    <span className="font-normal text-[#9E8C99]">
                      · {rev.location}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Vertical Radio Scent List */}
      {isSectionEnabled(sections, "scent") && (
        <section className="px-4 pb-14 sm:px-8">
          <div className="mx-auto max-w-[780px]">
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF0080]">
                CHOOSE YOUR SCENT
              </p>
              <h2 className="mt-2 text-[26px] font-bold sm:text-[32px]">
                One lotion, four moods
              </h2>
            </div>

            <div className="mt-7 space-y-3">
              {LP_VARIANTS.map((v) => {
                const active = selectedVariant.id === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariant(v)}
                    className={`flex w-full cursor-pointer items-center gap-4 rounded-[14px] border p-3.5 text-left transition-all ${
                      active
                        ? "border-[#FF0080] bg-[#FFF8FB]"
                        : "border-[#EDE3E8] bg-white hover:border-[#C7B8C1]"
                    }`}
                  >
                    <div
                      className="flex size-[56px] shrink-0 items-center justify-center overflow-hidden rounded-[10px]"
                      style={{ backgroundColor: v.cardBg }}
                    >
                      <img
                        src={v.image}
                        alt={v.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] font-bold">{v.name}</p>
                      <p className="text-[11.5px] text-[#6B616B]">
                        {v.subtitle}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-[14px] font-bold">
                          ৳{v.price.toLocaleString()}
                        </p>
                        <p className="text-[11px] text-[#9E8C99] line-through">
                          ৳{v.regularPrice.toLocaleString()}
                        </p>
                      </div>
                      <span
                        className={`flex size-5 items-center justify-center rounded-full border-2 ${
                          active ? "border-[#FF0080]" : "border-[#D2C2CB]"
                        }`}
                      >
                        {active && (
                          <span className="size-2.5 rounded-full bg-[#FF0080]" />
                        )}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 2x2 FAQ Grid */}
      {isSectionEnabled(sections, "faqs") && (
        <section className="border-t border-[#F2E8ED] px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-[1000px]">
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF0080]">
                FAQS
              </p>
              <h2 className="mt-2 text-[26px] font-bold sm:text-[32px]">
                Questions? Answered.
              </h2>
            </div>
            <div className="mt-8">
              <FaqAccordionList grid2={!mobile} />
            </div>
          </div>
        </section>
      )}

      {/* Reversed Checkout */}
      <LandingCheckoutBlock
        id="vd-checkout"
        product={product}
        selectedVariant={selectedVariant}
        mode="reversed"
      />

      <TemplateFooter />
    </div>
  );
}
