"use client";

import { useState } from "react";
import { Check, Droplets, Sparkles } from "lucide-react";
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
  FaqAccordionList,
  LandingCheckoutBlock,
  StarRow,
  TemplateFooter,
} from "./LandingTemplateShared";
import type { LandingTemplateProps } from "./TemplateWireframe";

export default function TemplateVariantB({
  product,
  sections,
  previewMode,
}: LandingTemplateProps) {
  const [selectedVariant, setSelectedVariant] = useState(LP_VARIANTS[0]!);
  const mobile = previewMode === "mobile";
  const hero = getSectionText(sections, "hero");
  const about = getSectionText(sections, "about");

  const scrollToCheckout = () => {
    document
      .getElementById("vb-checkout")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full bg-white text-[#292129]">
      <AnnouncementBar
        dark
        text="Cash on Delivery available all over Bangladesh · No advance payment"
      />

      {/* Editorial Centered Hero */}
      {isSectionEnabled(sections, "hero") && (
        <section className="px-4 pb-10 pt-10 text-center sm:px-8 sm:pt-14">
          <div className="mx-auto max-w-[1000px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF0080]">
              {hero?.eyebrow || `${product.brand} · KOREAN BODY CARE`}
            </p>
            <h1
              className={`mx-auto mt-2.5 max-w-[680px] font-bold leading-[1.12] tracking-tight ${
                mobile ? "text-[30px]" : "text-[34px] sm:text-[48px]"
              }`}
            >
              Deep moisture,{" "}
              <span className="text-[#FF0080]">zero stickiness.</span>
            </h1>
            <p className="mx-auto mt-3 max-w-[540px] text-[13.5px] leading-relaxed text-[#6B616B]">
              {hero?.description ||
                `${product.name} — 500 ml of deep, non-greasy moisture with a soft white musk scent that lasts all day.`}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <span className="text-[24px] font-bold text-[#292129]">
                ৳{selectedVariant.price.toLocaleString()}
              </span>
              <span className="text-[14px] text-[#9E8C99] line-through">
                ৳{selectedVariant.regularPrice.toLocaleString()}
              </span>
              <span className="rounded-full bg-[#EAFBF0] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
                SAVE ৳
                {(
                  selectedVariant.regularPrice - selectedVariant.price
                ).toLocaleString()}
              </span>
            </div>

            <div className="mt-4">
              <button
                type="button"
                onClick={scrollToCheckout}
                className="h-[44px] cursor-pointer rounded-full bg-[#FF0080] px-7 text-[13.5px] font-semibold text-white hover:bg-[#E00070]"
              >
                Order Now — Cash on Delivery
              </button>
            </div>

            <div className="mt-7 overflow-hidden rounded-[22px] bg-[#FFE4EF] shadow-sm">
              <img
                src={product.heroBanner}
                alt={product.name}
                className={`w-full object-cover ${
                  mobile ? "h-[240px]" : "h-[280px] sm:h-[420px]"
                }`}
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[12px] text-[#4F454F]">
              {[
                "48-hour deep moisture",
                "No sticky feel",
                "Original Korean product",
              ].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  <Check className="size-3.5 text-[#FF0080]" /> {t}
                </span>
              ))}
            </div>

            <div
              className={`mt-6 grid gap-4 border-y border-[#F0E3EA] py-5 ${
                mobile ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"
              }`}
            >
              {LP_STATS.map((st) => (
                <div key={st.value}>
                  <p className="text-[22px] font-bold">{st.value}</p>
                  <p className="text-[11px] text-[#6B616B]">{st.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why You'll Love It */}
      {isSectionEnabled(sections, "about") && (
        <section className="px-4 py-12 sm:px-8">
          <div className="mx-auto max-w-[1000px]">
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF0080]">
                {about?.eyebrow || "WHY YOU'LL LOVE IT"}
              </p>
              <h2 className="mt-2 text-[26px] font-bold sm:text-[32px]">
                {about?.heading || "Skincare your body will thank you for"}
              </h2>
              <p className="mx-auto mt-2 max-w-[520px] text-[13px] text-[#6B616B]">
                {about?.description ||
                  "Deep nourishment from honey and macadamia, in a texture that disappears into your skin."}
              </p>
            </div>

            <div
              className={`mt-8 grid items-stretch gap-5 ${
                mobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-[1.1fr_0.9fr]"
              }`}
            >
              <div className="overflow-hidden rounded-[18px] bg-[#FFE4EF]">
                <img
                  src={product.heroBanner}
                  alt="Product story"
                  className="h-full min-h-[260px] w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center gap-4">
                <div className="rounded-[14px] border border-[#EFE3E9] bg-white p-5">
                  <Droplets className="size-5 text-[#FF0080]" />
                  <h3 className="mt-2.5 text-[15px] font-bold">
                    48-hour deep moisture
                  </h3>
                  <p className="mt-1 text-[12.5px] text-[#6B616B]">
                    One application in the morning keeps skin hydrated till the
                    next day — no dry patches by evening.
                  </p>
                </div>
                <div className="rounded-[14px] border border-[#EFE3E9] bg-white p-5">
                  <Sparkles className="size-5 text-[#FF0080]" />
                  <h3 className="mt-2.5 text-[15px] font-bold">
                    A scent that stays with you
                  </h3>
                  <p className="mt-1 text-[12.5px] text-[#6B616B]">
                    The soft white musk fragrance lingers for hours — fresh and
                    clean, never overpowering.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2x2 How to Use */}
      {isSectionEnabled(sections, "how-to-use") && (
        <section className="bg-[#FFF0F6] px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-[920px]">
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
                mobile ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
              }`}
            >
              {LP_STEPS.map((st) => (
                <div
                  key={st.number}
                  className="rounded-[14px] border border-[#F2DFE7] bg-white p-5"
                >
                  <p className="text-[20px] font-bold text-[#FF0080]/30">
                    {st.number}
                  </p>
                  <h3 className="mt-2 text-[14.5px] font-bold">{st.title}</h3>
                  <p className="mt-1 text-[12.5px] text-[#6B616B]">
                    {st.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Quote + 2 Reviews */}
      {isSectionEnabled(sections, "testimonials") && (
        <section className="px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-[920px]">
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF0080]">
                LOVED BY CUSTOMERS
              </p>
              <h2 className="mt-2 text-[26px] font-bold sm:text-[32px]">
                Real reviews, real results
              </h2>
            </div>

            <div className="mt-8 rounded-[18px] border border-[#F0E3EA] bg-[#FFF8FB] p-6 text-center sm:p-8">
              <StarRow size={14} />
              <p className="mx-auto mt-3 max-w-[620px] text-[16px] font-medium leading-relaxed text-[#292129] sm:text-[18px]">
                &ldquo;{LP_REVIEWS[0]!.quote}&rdquo;
              </p>
              <p className="mt-3 text-[12.5px] font-semibold text-[#FF0080]">
                {LP_REVIEWS[0]!.name} · {LP_REVIEWS[0]!.location}
              </p>
            </div>

            <div
              className={`mt-4 grid gap-4 ${
                mobile ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
              }`}
            >
              {LP_REVIEWS.slice(1).map((rev) => (
                <div
                  key={rev.name}
                  className="rounded-[14px] border border-[#EFE3E9] bg-white p-5"
                >
                  <StarRow size={12} />
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#4F454F]">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                  <p className="mt-3 text-[12px] font-semibold text-[#292129]">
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

      {/* 2x2 Horizontal Scents */}
      {isSectionEnabled(sections, "scent") && (
        <section className="px-4 pb-14 sm:px-8">
          <div className="mx-auto max-w-[920px]">
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF0080]">
                CHOOSE YOUR SCENT
              </p>
              <h2 className="mt-2 text-[26px] font-bold sm:text-[32px]">
                One lotion, four moods
              </h2>
            </div>

            <div
              className={`mt-8 grid gap-4 ${
                mobile ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
              }`}
            >
              {LP_VARIANTS.map((v) => {
                const active = selectedVariant.id === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariant(v)}
                    className={`flex cursor-pointer items-center gap-4 rounded-[14px] border p-3.5 text-left transition-all ${
                      active
                        ? "border-[#FF0080] bg-[#FFF8FB]"
                        : "border-[#EDE3E8] bg-white hover:border-[#C7B8C1]"
                    }`}
                  >
                    <div
                      className="flex size-[86px] shrink-0 items-center justify-center overflow-hidden rounded-[10px]"
                      style={{ backgroundColor: v.cardBg }}
                    >
                      <img
                        src={v.image}
                        alt={v.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[14.5px] font-bold">{v.name}</p>
                      <p className="text-[11.5px] text-[#6B616B]">
                        {v.subtitle}
                      </p>
                      <p className="mt-1.5 text-[14px] font-bold">
                        ৳{v.price.toLocaleString()}{" "}
                        <span className="text-[11px] font-normal text-[#9E8C99] line-through">
                          ৳{v.regularPrice.toLocaleString()}
                        </span>
                      </p>
                      <p
                        className={`mt-1 text-[11px] font-semibold ${
                          active ? "text-[#FF0080]" : "text-[#9E8C99]"
                        }`}
                      >
                        {active ? "● Selected" : "○ Select"}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Centered Single-Column FAQ */}
      {isSectionEnabled(sections, "faqs") && (
        <section className="border-t border-[#F2E8ED] px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-[740px]">
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF0080]">
                FAQS
              </p>
              <h2 className="mt-2 text-[26px] font-bold sm:text-[32px]">
                Questions? Answered.
              </h2>
            </div>
            <div className="mt-7">
              <FaqAccordionList />
            </div>
          </div>
        </section>
      )}

      <LandingCheckoutBlock
        id="vb-checkout"
        product={product}
        selectedVariant={selectedVariant}
        mode="compact"
      />

      <TemplateFooter />
    </div>
  );
}
