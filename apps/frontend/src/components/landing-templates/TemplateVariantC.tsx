"use client";

import { useState } from "react";
import { Check, Droplets, MessageCircle, Sparkles } from "lucide-react";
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

export default function TemplateVariantC({
  product,
  sections,
  previewMode,
}: LandingTemplateProps) {
  const [selectedVariant, setSelectedVariant] = useState(LP_VARIANTS[0]!);
  const mobile = previewMode === "mobile";
  const hero = getSectionText(sections, "hero");
  const about = getSectionText(sections, "about");

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full bg-[#1C0B13] text-white">
      <AnnouncementBar />

      {/* Dark Split Hero */}
      {isSectionEnabled(sections, "hero") && (
        <section className="px-4 py-12 sm:px-8 sm:py-16">
          <div
            className={`mx-auto grid max-w-[1100px] items-center gap-8 ${
              mobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]"
            }`}
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF3B9A]">
                {hero?.eyebrow || `${product.brand} · KOREAN BODY CARE`}
              </p>
              <h1
                className={`mt-2.5 font-bold leading-[1.12] tracking-tight text-white ${
                  mobile ? "text-[30px]" : "text-[34px] sm:text-[48px]"
                }`}
              >
                Deep moisture,{" "}
                <span className="text-[#FF3B9A]">zero stickiness.</span>
              </h1>
              <p className="mt-3 max-w-[470px] text-[13.5px] leading-relaxed text-[#CFB9C5]">
                {hero?.description ||
                  `${product.name} — 500 ml of deep, non-greasy moisture with a soft white musk scent that stays all day.`}
              </p>

              <div className="mt-5 flex flex-wrap items-baseline gap-2.5">
                <span className="text-[28px] font-bold text-white">
                  ৳{selectedVariant.price.toLocaleString()}
                </span>
                <span className="text-[15px] text-[#9E8090] line-through">
                  ৳{selectedVariant.regularPrice.toLocaleString()}
                </span>
                <span className="rounded-full bg-[#FF0080]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#FF7AB8]">
                  SAVE ৳
                  {(
                    selectedVariant.regularPrice - selectedVariant.price
                  ).toLocaleString()}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollTo("vc-checkout")}
                  className="h-[44px] cursor-pointer rounded-full bg-[#FF0080] px-6 text-[13.5px] font-semibold text-white shadow-[0_8px_22px_rgba(255,0,128,0.35)] hover:bg-[#E00070]"
                >
                  Order Now — ৳{selectedVariant.price.toLocaleString()}
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("vc-reviews")}
                  className="h-[44px] cursor-pointer rounded-full border border-white/20 px-5 text-[13px] font-semibold text-white hover:border-[#FF3B9A]"
                >
                  See reviews
                </button>
              </div>

              <ul className="mt-5 space-y-2 text-[12.5px] text-[#D8C2CE]">
                {[
                  "48-hour deep moisture",
                  "No sticky or greasy feel",
                  "Original Korean product, sealed pack",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="size-4 text-[#FF3B9A]" /> {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-hidden rounded-[20px] border border-white/10 bg-[#2C1320] shadow-2xl">
              <img
                src={product.heroBanner}
                alt={product.name}
                className="h-[290px] w-full object-cover sm:h-[380px]"
              />
            </div>
          </div>
        </section>
      )}

      {/* Dark Stats Bar */}
      <section className="border-y border-white/10 bg-[#230E18] px-4 py-6 sm:px-8">
        <div
          className={`mx-auto grid max-w-[1100px] gap-4 text-center ${
            mobile ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"
          }`}
        >
          {LP_STATS.map((st) => (
            <div key={st.value}>
              <p className="text-[22px] font-bold text-white">{st.value}</p>
              <p className="text-[11.5px] text-[#B89DAE]">{st.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Col Dark Bento Benefits */}
      {isSectionEnabled(sections, "about") && (
        <section className="px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-[1100px]">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF3B9A]">
              {about?.eyebrow || "WHY YOU'LL LOVE IT"}
            </p>
            <h2 className="mt-2 max-w-[540px] text-[26px] font-bold sm:text-[34px]">
              {about?.heading || "Skincare your body will thank you for"}
            </h2>
            <p className="mt-2 max-w-[520px] text-[13px] text-[#C8B1BE]">
              {about?.description ||
                "Deep nourishment from honey and macadamia, in a texture that disappears into your skin."}
            </p>

            <div
              className={`mt-8 grid items-stretch gap-4 ${
                mobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-3"
              }`}
            >
              <div className="flex flex-col justify-between rounded-[16px] border border-white/10 bg-[#27111C] p-6">
                <div>
                  <h3 className="text-[16px] font-bold">
                    Silky, never sticky
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#C8B1BE]">
                    Absorbs in under a minute. Wear your clothes right after —
                    no white cast, no greasy film.
                  </p>
                </div>
                <p className="mt-6 text-[42px] font-bold leading-none text-[#FF3B9A]">
                  0%
                </p>
              </div>

              <div className="overflow-hidden rounded-[16px] border border-white/10 bg-[#27111C]">
                <img
                  src={product.heroBanner}
                  alt="Product closeup"
                  className="h-full min-h-[260px] w-full object-cover"
                />
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex-1 rounded-[16px] border border-white/10 bg-[#27111C] p-5">
                  <Droplets className="size-5 text-[#FF3B9A]" />
                  <h3 className="mt-2.5 text-[15px] font-bold">
                    48-hour deep moisture
                  </h3>
                  <p className="mt-1 text-[12px] text-[#C8B1BE]">
                    One application keeps skin hydrated till the next day — no
                    dry patches.
                  </p>
                </div>
                <div className="flex-1 rounded-[16px] border border-white/10 bg-[#27111C] p-5">
                  <Sparkles className="size-5 text-[#FF3B9A]" />
                  <h3 className="mt-2.5 text-[15px] font-bold">
                    A scent that stays with you
                  </h3>
                  <p className="mt-1 text-[12px] text-[#C8B1BE]">
                    Soft white musk lingers for hours — fresh, never
                    overpowering.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Split How to Use */}
      {isSectionEnabled(sections, "how-to-use") && (
        <section className="bg-[#230E18] px-4 py-14 sm:px-8">
          <div
            className={`mx-auto grid max-w-[1100px] items-center gap-8 ${
              mobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-[0.95fr_1.05fr]"
            }`}
          >
            <div className="overflow-hidden rounded-[18px] border border-white/10">
              <img
                src={product.heroBanner}
                alt="How to use"
                className="h-[280px] w-full object-cover sm:h-[380px]"
              />
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF3B9A]">
                HOW TO USE
              </p>
              <h2 className="mt-2 text-[26px] font-bold sm:text-[32px]">
                Four steps to softer skin
              </h2>
              <div className="mt-6 space-y-4">
                {LP_STEPS.map((st) => (
                  <div
                    key={st.number}
                    className="flex items-start gap-4 border-b border-white/10 pb-3.5 last:border-b-0"
                  >
                    <span className="text-[18px] font-bold text-[#FF3B9A]">
                      {st.number}
                    </span>
                    <div>
                      <h3 className="text-[14px] font-bold text-white">
                        {st.title}
                      </h3>
                      <p className="mt-0.5 text-[12px] text-[#C8B1BE]">
                        {st.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Dark Reviews */}
      {isSectionEnabled(sections, "testimonials") && (
        <section id="vc-reviews" className="px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-[1100px]">
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF3B9A]">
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
                  className="flex flex-col rounded-[14px] border border-white/10 bg-[#27111C] p-5"
                >
                  <StarRow size={13} color="#FF3B9A" />
                  <p className="mt-3 flex-1 text-[13px] leading-relaxed text-[#E3D0DB]">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                  <div className="mt-4 flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-full bg-[#FF0080]/25 text-[11px] font-bold text-[#FF8DC4]">
                      {rev.initials}
                    </span>
                    <div>
                      <p className="text-[12.5px] font-semibold text-white">
                        {rev.name}
                      </p>
                      <p className="text-[11px] text-[#B89DAE]">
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

      {/* Dark Scents */}
      {isSectionEnabled(sections, "scent") && (
        <section className="px-4 pb-14 sm:px-8">
          <div className="mx-auto max-w-[1100px]">
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF3B9A]">
                CHOOSE YOUR SCENT
              </p>
              <h2 className="mt-2 text-[26px] font-bold sm:text-[32px]">
                One lotion, four moods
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
                    className={`cursor-pointer rounded-[14px] border p-3.5 text-left transition-all ${
                      active
                        ? "border-[#FF3B9A] bg-[#341425]"
                        : "border-white/10 bg-[#27111C] hover:border-white/25"
                    }`}
                  >
                    <div className="flex h-[155px] items-center justify-center overflow-hidden rounded-[10px] bg-[#3D182C]">
                      <img
                        src={v.image}
                        alt={v.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <p className="mt-3 text-[14px] font-bold text-white">
                      {v.name}
                    </p>
                    <p className="text-[11.5px] text-[#C8B1BE]">{v.subtitle}</p>
                    <p className="mt-2 text-[14.5px] font-bold text-white">
                      ৳{v.price.toLocaleString()}{" "}
                      <span className="text-[11px] font-normal text-[#9E8090] line-through">
                        ৳{v.regularPrice.toLocaleString()}
                      </span>
                    </p>
                    <p
                      className={`mt-1.5 text-[11px] font-semibold ${
                        active ? "text-[#FF3B9A]" : "text-[#9E8090]"
                      }`}
                    >
                      {active ? "● Selected" : "○ Select"}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Dark FAQ */}
      {isSectionEnabled(sections, "faqs") && (
        <section className="border-t border-white/10 px-4 py-14 sm:px-8">
          <div
            className={`mx-auto grid max-w-[1100px] items-start gap-8 ${
              mobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-[0.75fr_1.25fr]"
            }`}
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF3B9A]">
                FAQS
              </p>
              <h2 className="mt-2 text-[26px] font-bold sm:text-[32px]">
                Questions? Answered.
              </h2>
              <div className="mt-5 rounded-[14px] border border-white/12 bg-[#2A131E] p-4">
                <p className="text-[13.5px] font-bold">Still have questions?</p>
                <p className="mt-1 text-[12px] text-[#C8B1BE]">
                  Message us on WhatsApp — we reply in minutes.
                </p>
                <a
                  href="https://wa.me/8801756848456"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex h-[36px] items-center gap-2 rounded-full bg-[#FF0080] px-4 text-[12px] font-semibold text-white hover:bg-[#E00070]"
                >
                  <MessageCircle className="size-3.5" /> Chat on WhatsApp
                </a>
              </div>
            </div>
            <FaqAccordionList dark />
          </div>
        </section>
      )}

      <LandingCheckoutBlock
        id="vc-checkout"
        product={product}
        selectedVariant={selectedVariant}
        mode="dark"
      />

      <TemplateFooter />
    </div>
  );
}
