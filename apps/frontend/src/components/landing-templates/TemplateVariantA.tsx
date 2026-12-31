"use client";

import { useState } from "react";
import { Check, Droplets, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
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

export default function TemplateVariantA({
  product,
  sections,
  previewMode,
}: LandingTemplateProps) {
  const [selectedVariant, setSelectedVariant] = useState(LP_VARIANTS[0]!);
  const mobile = previewMode === "mobile";

  const hero = getSectionText(sections, "hero");
  const about = getSectionText(sections, "about");
  const howto = getSectionText(sections, "how-to-use");

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full bg-white text-[#292129]">
      <AnnouncementBar />

      {/* Split Hero */}
      {isSectionEnabled(sections, "hero") && (
        <section className="px-4 py-12 sm:px-8 sm:py-16">
          <div
            className={`mx-auto grid max-w-[1100px] items-center gap-8 ${
              mobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]"
            }`}
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF0080]">
                {hero?.eyebrow || `${product.brand} · KOREAN BODY CARE`}
              </p>
              <h1
                className={`mt-2.5 font-bold leading-[1.12] tracking-tight ${
                  mobile ? "text-[30px]" : "text-[34px] sm:text-[48px]"
                }`}
              >
                Deep moisture,{" "}
                <span className="text-[#FF0080]">zero stickiness.</span>
              </h1>
              <p className="mt-3 max-w-[470px] text-[13.5px] leading-relaxed text-[#6B616B]">
                {hero?.description ||
                  `${product.name} — 500 ml of deep, non-greasy moisture with a soft white musk scent that lasts all day.`}
              </p>

              <div className="mt-5 flex flex-wrap items-baseline gap-2.5">
                <span className="text-[28px] font-bold text-[#292129]">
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

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollTo("va-checkout")}
                  className="h-[44px] cursor-pointer rounded-full bg-[#FF0080] px-6 text-[13.5px] font-semibold text-white hover:bg-[#E00070]"
                >
                  Order Now — ৳{selectedVariant.price.toLocaleString()}
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("va-steps")}
                  className="h-[44px] cursor-pointer rounded-full border border-[#DFD2D9] px-5 text-[13px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                >
                  See how it works
                </button>
              </div>

              <ul className="mt-5 space-y-2 text-[12.5px] text-[#4F454F]">
                {[
                  "48-hour deep moisture",
                  "No sticky or greasy feel",
                  "Original Korean product, sealed pack",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="size-4 text-[#FF0080]" /> {t}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="overflow-hidden rounded-[20px] bg-[#FFE4EF] shadow-sm">
                <img
                  src={product.heroBanner}
                  alt={product.name}
                  className="h-[290px] w-full object-cover sm:h-[380px]"
                />
              </div>
              <div className="mt-3 flex items-center justify-center gap-2 rounded-full border border-[#F0E3EA] bg-white px-4 py-2 text-[12px] shadow-xs">
                <StarRow size={12} />
                <span className="font-semibold text-[#292129]">4.8/5</span>
                <span className="text-[#6B616B]">from 320+ happy customers</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Stats */}
      <section className="border-y border-[#F2E8ED] px-4 py-6 sm:px-8">
        <div
          className={`mx-auto grid max-w-[1100px] gap-4 text-center ${
            mobile ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"
          }`}
        >
          {LP_STATS.map((st) => (
            <div key={st.value}>
              <p className="text-[22px] font-bold">{st.value}</p>
              <p className="text-[11.5px] text-[#6B616B]">{st.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Split About */}
      {isSectionEnabled(sections, "about") && (
        <section className="px-4 py-14 sm:px-8">
          <div
            className={`mx-auto grid max-w-[1100px] items-center gap-8 ${
              mobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-[0.95fr_1.05fr]"
            }`}
          >
            <div className="overflow-hidden rounded-[18px] bg-[#FFE4EF]">
              <img
                src={product.heroBanner}
                alt="About product"
                className="h-[280px] w-full object-cover sm:h-[360px]"
              />
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF0080]">
                {about?.eyebrow || "WHY YOU'LL LOVE IT"}
              </p>
              <h2 className="mt-2 text-[26px] font-bold leading-tight sm:text-[32px]">
                {about?.heading || "Skincare your body will thank you for"}
              </h2>
              <p className="mt-2.5 text-[13px] leading-relaxed text-[#6B616B]">
                {about?.description ||
                  "A Korean body lotion made for our weather — deep nourishment from honey and macadamia, in a texture that disappears into your skin."}
              </p>

              <div className="mt-5 space-y-3.5">
                {[
                  {
                    Icon: Droplets,
                    title: "48-hour deep moisture",
                    desc: "One application keeps skin hydrated till the next day — no dry patches.",
                  },
                  {
                    Icon: Sparkles,
                    title: "A scent that stays with you",
                    desc: "Soft white musk fragrance lingers for hours — never overpowering.",
                  },
                  {
                    Icon: ShieldCheck,
                    title: "Silky, never sticky",
                    desc: "Absorbs in under a minute — wear your clothes right after.",
                  },
                ].map(({ Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF0F6] text-[#FF0080]">
                      <Icon className="size-4" />
                    </span>
                    <div>
                      <p className="text-[14px] font-bold">{title}</p>
                      <p className="text-[12px] text-[#6B616B]">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {["Honey Extract", "Macadamia Oil", "White Musk"].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[#E7DEE3] bg-[#FDFBFC] px-3 py-1 text-[11.5px] font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* How to Use Blush Band */}
      {isSectionEnabled(sections, "how-to-use") && (
        <section id="va-steps" className="bg-[#FFF0F6] px-4 py-14 sm:px-8">
          <div className="mx-auto max-w-[1100px]">
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF0080]">
                {howto?.eyebrow || "HOW TO USE"}
              </p>
              <h2 className="mt-2 text-[26px] font-bold sm:text-[32px]">
                {howto?.heading || "Four steps to softer skin"}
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
                  <p className="mt-1.5 text-[12px] leading-relaxed text-[#6B616B]">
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
          <div className="mx-auto max-w-[1100px]">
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
                  className="flex flex-col rounded-[14px] border border-[#EFE3E9] bg-white p-5"
                >
                  <StarRow size={13} />
                  <p className="mt-3 flex-1 text-[13px] leading-relaxed text-[#4F454F]">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                  <div className="mt-4 flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-full bg-[#FFEAF4] text-[11px] font-bold text-[#FF0080]">
                      {rev.initials}
                    </span>
                    <div>
                      <p className="text-[12.5px] font-semibold">{rev.name}</p>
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

      {/* Scents */}
      {isSectionEnabled(sections, "scent") && (
        <section className="px-4 pb-14 sm:px-8">
          <div className="mx-auto max-w-[1100px]">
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
                        ? "border-[#FF0080] bg-[#FFF8FB]"
                        : "border-[#EDE3E8] bg-white hover:border-[#C7B8C1]"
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
                    <p className="mt-3 text-[14px] font-bold">{v.name}</p>
                    <p className="text-[11.5px] text-[#6B616B]">{v.subtitle}</p>
                    <p className="mt-2 text-[14.5px] font-bold">
                      ৳{v.price.toLocaleString()}{" "}
                      <span className="text-[11.5px] font-normal text-[#9E8C99] line-through">
                        ৳{v.regularPrice.toLocaleString()}
                      </span>
                    </p>
                    <p
                      className={`mt-1.5 text-[11.5px] font-semibold ${
                        active ? "text-[#FF0080]" : "text-[#9E8C99]"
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

      {/* Split FAQ + WhatsApp */}
      {isSectionEnabled(sections, "faqs") && (
        <section className="border-t border-[#F2E8ED] px-4 py-14 sm:px-8">
          <div
            className={`mx-auto grid max-w-[1100px] items-start gap-8 ${
              mobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-[0.75fr_1.25fr]"
            }`}
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF0080]">
                FAQS
              </p>
              <h2 className="mt-2 text-[26px] font-bold sm:text-[32px]">
                Questions? Answered.
              </h2>
              <p className="mt-2 text-[13px] text-[#6B616B]">
                Everything you might want to know before ordering.
              </p>
              <div className="mt-5 rounded-[14px] border border-[#F0E3EA] bg-[#FFF5FA] p-4">
                <p className="text-[13.5px] font-bold">Still have questions?</p>
                <p className="mt-1 text-[12px] text-[#6B616B]">
                  Message us on WhatsApp — we usually reply within a few
                  minutes, 10 AM to 10 PM.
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

            <FaqAccordionList />
          </div>
        </section>
      )}

      <LandingCheckoutBlock
        id="va-checkout"
        product={product}
        selectedVariant={selectedVariant}
        mode="two-col"
      />

      <TemplateFooter />
    </div>
  );
}
