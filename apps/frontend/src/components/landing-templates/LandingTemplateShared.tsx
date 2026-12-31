"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  Instagram,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  Star,
  Truck,
  Youtube,
  Facebook,
} from "lucide-react";
import {
  LP_FAQS,
  type LpProductOption,
  type LpVariantItem,
} from "./landingTemplateTypes";

export function StarRow({
  count = 5,
  size = 14,
  color = "#FF0080",
}: {
  count?: number;
  size?: number;
  color?: string;
}) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          style={{ width: size, height: size, color, fill: color }}
        />
      ))}
    </span>
  );
}

export function AnnouncementBar({
  dark = false,
  text = "Free delivery inside Dhaka on orders over ৳1,500 · 100% authentic Korean skincare",
}: {
  dark?: boolean;
  text?: string;
}) {
  return (
    <div
      className={`px-4 py-2 text-center text-[11px] font-medium tracking-wide sm:text-[12px] ${
        dark ? "bg-[#260C18] text-white" : "bg-[#FF0080] text-white"
      }`}
    >
      {text}
    </div>
  );
}

export function TemplateFooter() {
  return (
    <footer className="bg-[#230B16] px-5 pb-8 pt-12 text-white sm:px-8">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
        <div>
          <p className="text-[20px] font-bold tracking-tight text-white">
            BBQ K Shop
          </p>
          <p className="mt-3 max-w-[260px] text-[12.5px] leading-relaxed text-[#C9B3BF]">
            Authentic Korean and Japanese skincare, delivered to your door
            anywhere in Bangladesh.
          </p>
          <div className="mt-4 flex items-center gap-2.5">
            {[Facebook, Instagram, Youtube].map((Icon, i) => (
              <span
                key={i}
                className="flex size-8 items-center justify-center rounded-lg bg-white/10 text-white"
              >
                <Icon className="size-4" />
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-white/90">
            Shop
          </p>
          <ul className="mt-3 space-y-2 text-[12.5px] text-[#C9B3BF]">
            <li>Body Care</li>
            <li>Skin Care</li>
            <li>Hair Care</li>
            <li>Combo Offers</li>
            <li>Best Sellers</li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-white/90">
            Help
          </p>
          <ul className="mt-3 space-y-2 text-[12.5px] text-[#C9B3BF]">
            <li>Track Order</li>
            <li>Shipping &amp; Delivery</li>
            <li>Return &amp; Refund</li>
            <li>FAQs</li>
            <li>Skin School</li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-white/90">
            Contact
          </p>
          <ul className="mt-3 space-y-2.5 text-[12.5px] text-[#C9B3BF]">
            <li className="flex items-center gap-2">
              <Phone className="size-3.5 text-[#FF0080]" />
              +880 1756-848456
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-3.5 text-[#FF0080]" />
              bbqkshop@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-3.5 text-[#FF0080]" />
              Dhanmondi, Dhaka 1209
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1160px] flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-[11px] text-[#9E8492] sm:flex-row">
        <p>© 2026 BBQ K Shop. All rights reserved.</p>
        <p>100% Authentic · Cash on Delivery · Nationwide Delivery</p>
      </div>
    </footer>
  );
}

export function FaqAccordionList({
  dark = false,
  grid2 = false,
}: {
  dark?: boolean;
  grid2?: boolean;
}) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div
      className={
        grid2
          ? "grid grid-cols-1 gap-3.5 md:grid-cols-2"
          : "flex flex-col gap-3"
      }
    >
      {LP_FAQS.slice(0, grid2 ? 4 : 5).map((faq, idx) => {
        const isOpen = grid2 ? true : openIdx === idx;
        return (
          <div
            key={faq.question}
            className={`rounded-[12px] border px-4 py-3.5 transition-colors ${
              dark
                ? "border-white/12 bg-[#2A131E] text-white"
                : "border-[#EADFE5] bg-white text-[#292129]"
            }`}
          >
            <button
              type="button"
              onClick={() => !grid2 && setOpenIdx(isOpen ? -1 : idx)}
              className={`flex w-full items-center justify-between gap-3 text-left text-[13.5px] font-semibold ${
                grid2 ? "cursor-default" : "cursor-pointer"
              }`}
            >
              <span>{faq.question}</span>
              {!grid2 && (
                <ChevronDown
                  className={`size-4 shrink-0 transition-transform ${
                    isOpen ? "rotate-180 text-[#FF0080]" : "opacity-60"
                  }`}
                />
              )}
            </button>
            {isOpen && (
              <p
                className={`mt-2 text-[12.5px] leading-relaxed ${
                  dark ? "text-[#CDB7C3]" : "text-[#6B616B]"
                }`}
              >
                {faq.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

interface CheckoutSectionProps {
  id?: string;
  product: LpProductOption;
  selectedVariant: LpVariantItem;
  mode?: "two-col" | "reversed" | "compact" | "dark";
  showCoupon?: boolean;
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
}

export function LandingCheckoutBlock({
  id = "lp-checkout",
  product,
  selectedVariant,
  mode = "two-col",
  showCoupon = false,
  eyebrow = "ORDER NOW",
  heading = "Cash on delivery, anywhere in Bangladesh",
  subtitle = "Fill in the form and we will call to confirm. Pay only when your lotion is in your hands.",
}: CheckoutSectionProps) {
  const dark = mode === "dark";
  const [qty, setQty] = useState(1);
  const [area, setArea] = useState<"inside" | "outside">("inside");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [referral, setReferral] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const subtotal = selectedVariant.price * qty;
  const discount = couponApplied ? Math.round(subtotal * 0.1) : Math.max(0, (selectedVariant.regularPrice - selectedVariant.price) * qty);
  const delivery = area === "inside" ? 60 : 120;
  const total = Math.max(0, subtotal - (couponApplied ? Math.round(subtotal * 0.1) : 0) + delivery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const cardSurface = dark
    ? "border-white/10 bg-[#26111B] text-white"
    : "border-[#EADFE5] bg-white text-[#292129]";
  const inputSurface = dark
    ? "border-white/15 bg-[#1B0B13] text-white placeholder:text-[#967C89]"
    : "border-[#DFD2D9] bg-white text-[#292129] placeholder:text-[#A3929B]";
  const mutedText = dark ? "text-[#C6AEBB]" : "text-[#6B616B]";

  const summaryPanel = (
    <div className={`rounded-[14px] border p-5 ${cardSurface}`}>
      <p className="text-[14px] font-semibold">Order summary</p>
      <div className="mt-4 flex items-center gap-3 border-b border-current/10 pb-4">
        <img
          src={selectedVariant.image}
          alt={selectedVariant.name}
          className="size-[52px] shrink-0 rounded-[10px] object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold">{product.name}</p>
          <p className={`text-[11.5px] ${mutedText}`}>
            500 ml · {selectedVariant.name}
          </p>
        </div>
        <p className="shrink-0 text-[13.5px] font-semibold">
          ৳{selectedVariant.price.toLocaleString()}
        </p>
      </div>

      <div className="mt-3.5 flex items-center justify-between text-[12.5px]">
        <span className={mutedText}>Quantity</span>
        <div
          className={`inline-flex items-center gap-3 rounded-full border px-2 py-1 ${
            dark ? "border-white/15" : "border-[#DFD2D9]"
          }`}
        >
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="cursor-pointer p-0.5 hover:text-[#FF0080]"
          >
            <Minus className="size-3.5" />
          </button>
          <span className="min-w-[16px] text-center text-[12.5px] font-semibold">
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty((q) => q + 1)}
            className="cursor-pointer p-0.5 hover:text-[#FF0080]"
          >
            <Plus className="size-3.5" />
          </button>
        </div>
      </div>

      {showCoupon && (
        <div className="mt-4 space-y-2.5 border-t border-current/10 pt-3.5">
          <div className="flex gap-2">
            <input
              type="text"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="Coupon code (try GLOW10)"
              className={`h-[36px] min-w-0 flex-1 rounded-[8px] border px-3 text-[12px] outline-none focus:border-[#FF0080] ${inputSurface}`}
            />
            <button
              type="button"
              onClick={() => setCouponApplied(Boolean(coupon.trim()))}
              className={`h-[36px] cursor-pointer rounded-[8px] border px-3 text-[12px] font-semibold transition-colors ${
                dark
                  ? "border-white/20 text-white hover:border-[#FF0080]"
                  : "border-[#DFD2D9] text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
              }`}
            >
              Apply
            </button>
          </div>
          <input
            type="text"
            value={referral}
            onChange={(e) => setReferral(e.target.value)}
            placeholder="Referral code (optional)"
            className={`h-[36px] w-full rounded-[8px] border px-3 text-[12px] outline-none focus:border-[#FF0080] ${inputSurface}`}
          />
        </div>
      )}

      <div className="mt-4 space-y-2 border-t border-current/10 pt-3.5 text-[12.5px]">
        <div className="flex justify-between">
          <span className={mutedText}>Subtotal</span>
          <span>৳{subtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className={mutedText}>Savings</span>
          <span className="font-medium text-[#16A34A]">
            -৳{discount.toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between">
          <span className={mutedText}>Delivery</span>
          <span>৳{delivery}</span>
        </div>
        <div className="flex justify-between border-t border-current/10 pt-2.5 text-[15px] font-bold">
          <span>Total</span>
          <span className="text-[#FF0080]">৳{total.toLocaleString()}</span>
        </div>
      </div>

      <button
        type="submit"
        className="mt-4 h-[44px] w-full cursor-pointer rounded-[10px] bg-[#FF0080] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#E00070]"
      >
        Place Order — ৳{total.toLocaleString()}
      </button>

      <div
        className={`mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10.5px] ${mutedText}`}
      >
        <span className="inline-flex items-center gap-1">
          <ShieldCheck className="size-3 text-[#FF0080]" /> 100% Authentic
        </span>
        <span className="inline-flex items-center gap-1">
          <Truck className="size-3 text-[#FF0080]" /> Fast Delivery
        </span>
        <span className="inline-flex items-center gap-1">
          <Check className="size-3 text-[#FF0080]" /> 7-Day Return
        </span>
      </div>
    </div>
  );

  const formPanel = (
    <div className={`rounded-[14px] border p-5 ${cardSurface}`}>
      <p className="text-[14px] font-semibold">Your information</p>
      <div className="mt-4 space-y-3.5">
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-medium">
            Full name
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={`h-[42px] w-full rounded-[8px] border px-3 text-[13px] outline-none focus:border-[#FF0080] ${inputSurface}`}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-medium">
            Mobile number
          </span>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="01XXXXXXXXX"
            className={`h-[42px] w-full rounded-[8px] border px-3 text-[13px] outline-none focus:border-[#FF0080] ${inputSurface}`}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-medium">
            Full address
          </span>
          <input
            type="text"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="House, road, area and city"
            className={`h-[42px] w-full rounded-[8px] border px-3 text-[13px] outline-none focus:border-[#FF0080] ${inputSurface}`}
          />
        </label>

        <div>
          <span className="mb-1.5 block text-[12px] font-medium">
            Delivery area
          </span>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {(
              [
                { id: "inside", label: "Inside Dhaka · ৳60" },
                { id: "outside", label: "Outside Dhaka · ৳120" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setArea(opt.id)}
                className={`flex h-[40px] cursor-pointer items-center gap-2 rounded-[8px] border px-3 text-[12.5px] font-medium transition-colors ${
                  area === opt.id
                    ? dark
                      ? "border-[#FF0080] bg-[#361322] text-white"
                      : "border-[#FF0080] bg-[#FFF5FA] text-[#292129]"
                    : dark
                      ? "border-white/15 text-[#CDB7C3]"
                      : "border-[#DFD2D9] text-[#6B616B]"
                }`}
              >
                <span
                  className={`flex size-4 items-center justify-center rounded-full border ${
                    area === opt.id ? "border-[#FF0080]" : "border-current/40"
                  }`}
                >
                  {area === opt.id && (
                    <span className="size-2 rounded-full bg-[#FF0080]" />
                  )}
                </span>
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`flex items-center justify-between rounded-[10px] border px-3.5 py-2.5 ${
            dark
              ? "border-[#FF0080]/60 bg-[#321220]"
              : "border-[#FF0080]/40 bg-[#FFF5FA]"
          }`}
        >
          <div>
            <p className="text-[12.5px] font-semibold">Cash on Delivery</p>
            <p className={`text-[11px] ${mutedText}`}>
              Pay when your order arrives
            </p>
          </div>
          <Check className="size-4 text-[#FF0080]" />
        </div>

        {mode === "compact" && (
          <button
            type="submit"
            className="h-[44px] w-full cursor-pointer rounded-[10px] bg-[#FF0080] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#E00070]"
          >
            Place Order — ৳{total.toLocaleString()}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <section
      id={id}
      className={`px-4 py-14 sm:px-8 ${
        dark ? "bg-[#220E18] text-white" : "bg-[#FFF0F6] text-[#292129]"
      }`}
    >
      <div className="mx-auto max-w-[1040px]">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FF0080]">
            {eyebrow}
          </p>
          <h2 className="mt-2 text-[24px] font-bold tracking-tight sm:text-[32px]">
            {heading}
          </h2>
          <p className={`mx-auto mt-2 max-w-[520px] text-[13px] ${mutedText}`}>
            {subtitle}
          </p>
        </div>

        {submitted && (
          <div className="mx-auto mt-5 max-w-[560px] rounded-[10px] border border-[#22C55E]/40 bg-[#ECFDF3] px-4 py-3 text-center text-[13px] font-medium text-[#15803D]">
            Order preview submitted! ({qty}× {selectedVariant.name} · Total ৳
            {total.toLocaleString()})
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8">
          {mode === "compact" ? (
            <div className="mx-auto max-w-[540px] space-y-4">
              <div className={`flex items-center gap-3 rounded-[14px] border p-4 ${cardSurface}`}>
                <img
                  src={selectedVariant.image}
                  alt={selectedVariant.name}
                  className="size-12 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-semibold">
                    {product.name}
                  </p>
                  <p className={`text-[11.5px] ${mutedText}`}>
                    500 ml · {selectedVariant.name} · Qty {qty}
                  </p>
                </div>
                <p className="shrink-0 text-[15px] font-bold text-[#FF0080]">
                  Total ৳{total.toLocaleString()}
                </p>
              </div>
              {formPanel}
            </div>
          ) : mode === "reversed" ? (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[0.88fr_1.12fr]">
              {summaryPanel}
              {formPanel}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.12fr_0.88fr]">
              {formPanel}
              {summaryPanel}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
