"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import {
  LP_ASSETS,
  LP_INGREDIENTS,
  LP_REVIEWS,
  LP_VARIANTS,
  getSectionText,
  isSectionEnabled,
  type LpProductOption,
  type LpSectionItem,
} from "./landingTemplateTypes";
import {
  LandingCheckoutBlock,
  StarRow,
  TemplateFooter,
} from "./LandingTemplateShared";

export interface LandingTemplateProps {
  product: LpProductOption;
  sections?: LpSectionItem[];
  previewMode?: "desktop" | "mobile";
}

export default function TemplateWireframe({
  product,
  sections,
  previewMode,
}: LandingTemplateProps) {
  const [selectedVariant, setSelectedVariant] = useState(LP_VARIANTS[0]!);
  const mobile = previewMode === "mobile";

  const hero = getSectionText(sections, "hero");
  const about = getSectionText(sections, "about");
  const reviewsSec = getSectionText(sections, "testimonials");
  const scentSec = getSectionText(sections, "scent");

  const benefits = [
    {
      title: "Honey Extract",
      desc: "Pure honey extract locks in moisture and calms skin.",
    },
    {
      title: "Macadamia Oil",
      desc: "Feeds your skin with the same lipids it loses every day.",
    },
    {
      title: "48-Hour Deep Moisture",
      desc: "One morning application keeps skin hydrated till the next day.",
    },
    {
      title: "A Scent That Stays",
      desc: "Soft white musk lingers for hours — fresh, never overpowering.",
    },
    {
      title: "Silky, Never Sticky",
      desc: "Absorbs in under a minute — no waiting, no residue.",
    },
  ];

  const scrollToCheckout = () => {
    document
      .getElementById("wf-checkout")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full bg-white text-[#292129]">
      {/* Minimal Header */}
      <header className="border-b border-[#F1E8ED] bg-white px-5 py-3.5 sm:px-8">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-3">
          <span className="text-[20px] font-bold tracking-tight text-[#FF0080]">
            BBQ K Shop
          </span>
          <button
            type="button"
            onClick={scrollToCheckout}
            className="inline-flex h-[38px] cursor-pointer items-center gap-1.5 rounded-full bg-[#FF0080] px-5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#E00070]"
          >
            Order Now <ArrowRight className="size-3.5" />
          </button>
        </div>
      </header>

      {/* Hero */}
      {isSectionEnabled(sections, "hero") && (
        <section className="px-4 pb-14 pt-10 text-center sm:px-8 sm:pt-14">
          <div className="mx-auto max-w-[1040px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF0080]">
              {hero?.eyebrow || `${product.brand} · KOREAN BODY CARE`}
            </p>
            <h1
              className={`mx-auto mt-2.5 max-w-[720px] font-bold leading-tight tracking-tight text-[#292129] ${
                mobile ? "text-[28px]" : "text-[30px] sm:text-[44px]"
              }`}
            >
              {hero?.heading || "Deep moisture, zero stickiness."}
            </h1>
            <p className="mx-auto mt-3 max-w-[620px] text-[13.5px] leading-relaxed text-[#6B616B]">
              {hero?.description ||
                `${product.name} — ${product.variant}. Pure natural moisture with honey and macadamia oil, and a soft fragrance that stays all day.`}
            </p>

            <div className="mt-7 overflow-hidden rounded-[20px] bg-[#FFE4EF] shadow-sm">
              <img
                src={product.heroBanner}
                alt={product.name}
                className={`w-full object-cover ${
                  mobile ? "h-[240px]" : "h-[260px] sm:h-[420px]"
                }`}
              />
            </div>

            <div className="mt-6 flex flex-col items-center gap-2.5">
              <button
                type="button"
                onClick={scrollToCheckout}
                className="inline-flex h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#FF0080] px-7 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#E00070]"
              >
                Order Now <ArrowRight className="size-4" />
              </button>
              <div className="flex items-center gap-2 text-[12px] text-[#6B616B]">
                <StarRow size={13} />
                <span>4.8 · Loved by 320+ customers</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Why You'll Love It */}
      {isSectionEnabled(sections, "about") && (
        <section className="bg-[#FFF5FA] px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-[1080px]">
            <div className="text-center">
              <h2 className="text-[26px] font-bold sm:text-[32px]">
                Why You&apos;ll Love It
              </h2>
              <p className="mt-1.5 text-[13px] text-[#6B616B]">
                The benefits your skin feels from the very first use
              </p>
            </div>

            <div
              className={`mt-8 grid items-stretch gap-6 ${
                mobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]"
              }`}
            >
              <div className="overflow-hidden rounded-[18px] bg-white shadow-sm">
                <img
                  src={LP_ASSETS.whyWoman}
                  alt="Skincare application"
                  className="h-full min-h-[280px] w-full object-cover"
                />
              </div>

              <div className="rounded-[18px] border border-[#F0E3EA] bg-white p-6 sm:p-7">
                <h3 className="text-[20px] font-bold text-[#292129]">
                  {about?.heading || "Skincare your body will thank you for"}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#6B616B]">
                  {about?.description ||
                    "A Korean body lotion made for our weather — deep nourishment from honey and macadamia, in a feel that disappears into your skin."}
                </p>

                <ul className="mt-5 space-y-3.5">
                  {benefits.map((b) => (
                    <li key={b.title} className="flex items-start gap-3">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#FFE4F1] text-[#FF0080]">
                        <Check className="size-3.5 stroke-[2.5]" />
                      </span>
                      <div>
                        <p className="text-[13.5px] font-semibold text-[#292129]">
                          {b.title}
                        </p>
                        <p className="text-[12px] text-[#6B616B]">{b.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Key Ingredients */}
      <section className="px-4 py-14 sm:px-8">
        <div className="mx-auto max-w-[1120px]">
          <div className="text-center">
            <h2 className="text-[26px] font-bold sm:text-[32px]">
              Key Ingredients
            </h2>
            <p className="mt-1.5 text-[13px] text-[#6B616B]">
              Four heroes inside every bottle
            </p>
          </div>

          <div
            className={`mt-8 grid gap-4 ${
              mobile
                ? "grid-cols-1"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            }`}
          >
            {LP_INGREDIENTS.map((item) => (
              <div
                key={item.name}
                className="flex flex-col overflow-hidden rounded-[14px] border border-[#EDE3E8] bg-white p-3.5"
              >
                <div className="overflow-hidden rounded-[10px] bg-[#FFF4F8]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-[135px] w-full object-cover"
                  />
                </div>
                <h3 className="mt-3 text-center text-[14.5px] font-bold text-[#292129]">
                  {item.name}
                </h3>
                <p className="mt-0.5 text-center text-[11px] font-semibold text-[#FF0080]">
                  {item.tag}
                </p>
                <p className="mt-2 flex-1 text-center text-[11.5px] leading-relaxed text-[#6B616B]">
                  {item.description}
                </p>
                <p className="mt-3 border-t border-[#F2E9EE] pt-2.5 text-center text-[11px] font-medium text-[#292129]">
                  ✓ {item.result}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      {isSectionEnabled(sections, "testimonials") && (
        <section className="bg-[#FFF5FA] px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-[1080px]">
            <div className="text-center">
              <h2 className="text-[26px] font-bold sm:text-[32px]">
                {reviewsSec?.heading || "Customer Reviews"}
              </h2>
              <p className="mt-1.5 text-[13px] text-[#6B616B]">
                Real reviews from verified buyers across Bangladesh
              </p>
            </div>

            <div
              className={`mt-8 grid gap-4 ${
                mobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-3"
              }`}
            >
              {LP_REVIEWS.map((rev) => (
                <div
                  key={rev.name}
                  className="flex flex-col rounded-[14px] border border-[#EFE3E9] bg-white p-5"
                >
                  <StarRow size={13} />
                  <p className="mt-3 flex-1 text-[13px] leading-relaxed text-[#4F454F]">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                  <div className="mt-4 flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-full bg-[#FFE4F1] text-[11px] font-bold text-[#FF0080]">
                      {rev.initials}
                    </span>
                    <div>
                      <p className="text-[12.5px] font-semibold text-[#292129]">
                        {rev.name}
                      </p>
                      <p className="text-[11px] text-[#9E8C99]">
                        {rev.location}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Product Variants */}
      {isSectionEnabled(sections, "scent") && (
        <section className="px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-[1120px]">
            <div className="text-center">
              <h2 className="text-[26px] font-bold sm:text-[32px]">
                {scentSec?.heading || "Product Variants"}
              </h2>
              <p className="mt-1.5 text-[13px] text-[#6B616B]">
                One lotion, four moods — same deep-moisture formula
              </p>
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
                  <div
                    key={v.id}
                    className={`rounded-[14px] border p-3.5 transition-colors ${
                      active
                        ? "border-[#FF0080] bg-[#FFF8FB]"
                        : "border-[#EDE3E8] bg-white"
                    }`}
                  >
                    <div
                      className="flex h-[155px] items-center justify-center overflow-hidden rounded-[10px]"
                      style={{ backgroundColor: v.cardBg }}
                    >
                      <img
                        src={v.image}
                        alt={v.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <h3 className="mt-3 text-[14px] font-bold text-[#292129]">
                      {v.name}
                    </h3>
                    <p className="text-[11.5px] text-[#6B616B]">{v.subtitle}</p>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-[15px] font-bold text-[#FF0080]">
                        ৳{v.price.toLocaleString()}
                      </span>
                      <span className="text-[11.5px] text-[#9E8C99] line-through">
                        ৳{v.regularPrice.toLocaleString()}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedVariant(v)}
                      className={`mt-3 h-[34px] w-full cursor-pointer rounded-full border text-[12px] font-semibold transition-colors ${
                        active
                          ? "border-[#FF0080] bg-[#FF0080] text-white"
                          : "border-[#FF0080] text-[#FF0080] hover:bg-[#FFF0F6]"
                      }`}
                    >
                      {active ? "Selected ✓" : "Select"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Checkout */}
      <LandingCheckoutBlock
        id="wf-checkout"
        product={product}
        selectedVariant={selectedVariant}
        mode="two-col"
        showCoupon
        eyebrow=""
        heading="Checkout"
        subtitle="Cash on delivery, anywhere in Bangladesh — pay only when your lotion is in your hands"
      />

      <TemplateFooter />
    </div>
  );
}
