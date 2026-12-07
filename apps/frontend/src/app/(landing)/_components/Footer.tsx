"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";

const TRUST_BADGES = [
  {
    title: "100% Authentic",
    subtitle: "Genuine Korean beauty",
    icon: "/images/footer/d2cbd.svg",
  },
  {
    title: "Cash on Delivery",
    subtitle: "Pay when it arrives",
    icon: "/images/footer/e5ee6.svg",
  },
  {
    title: "Nationwide Delivery",
    subtitle: "Nationwide Delivery",
    icon: "/images/footer/88844.svg",
  },
  {
    title: "Damaged or Wrong Item?",
    subtitle: "Report within 7 working days",
    icon: "/images/footer/5864e.svg",
  },
];

const SHOP_LINKS = [
  { label: "Skin Care", href: "/category/skin-care" },
  { label: "Color Cosmetics", href: "/category/color-cosmetics" },
  { label: "Accessories", href: "/category/accessories" },
  { label: "All Products", href: "/products" },
  { label: "Brands", href: "/brands" },
  { label: "Categories", href: "/categories" },
  { label: "Refer & Earn", href: "/refer-and-earn" },
  { label: "Take the Skin Quiz", href: "/skin-quiz" },
  { label: "Skin School", href: "/skin-school" },
  { label: "Blogs", href: "/blogs" },
];

const CUSTOMER_CARE_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Reviews", href: "/reviews" },
  { label: "Return & Refund", href: "/return-policy" },
  { label: "Shipping & Delivery", href: "/shipping" },
  { label: "Store Location", href: "/stores" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://facebook.com", icon: "/images/footer/a4e79.svg" },
  { label: "Twitter", href: "https://twitter.com", icon: "/images/footer/20506.svg" },
  { label: "Pinterest", href: "https://pinterest.com", icon: "/images/footer/e9f16.svg" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "/images/footer/5301f.svg" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="w-full bg-[#290D1A] text-white">
      <div className="mx-auto max-w-[1440px] px-5 pt-5 sm:px-6 sm:pt-8 lg:px-12 lg:pt-[36px] xl:px-16">
        {/* Top 4 Trust Badges: 2x2 vertical cards on mobile, 4 horizontal cards on desktop */}
        <div className="grid grid-cols-2 gap-[12px] lg:grid-cols-4 lg:gap-[20px]">
          {TRUST_BADGES.map((badge) => (
            <div
              key={badge.title}
              className="flex min-h-[94px] flex-col items-start justify-center gap-[6px] rounded-[8px] border border-[#4D293B] bg-[#210D17] p-[9px] lg:h-[76px] lg:min-h-0 lg:flex-row lg:items-center lg:justify-start lg:gap-[14px] lg:rounded-[14px] lg:px-[15px] lg:py-0"
            >
              <div className="flex size-[30px] shrink-0 items-center justify-center rounded-[4px] bg-[#3B1929] lg:size-[44px] lg:rounded-[10px]">
                <img
                  src={badge.icon}
                  alt=""
                  className="size-[18px] lg:size-[22px]"
                />
              </div>
              <div className="flex w-full min-w-0 flex-col gap-[4px] leading-[1.3]">
                <p className="truncate text-[14px] font-medium text-white">
                  {badge.title}
                </p>
                <p className="truncate text-[12px] font-normal text-white/60 lg:text-[#9E8C99]">
                  {badge.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Middle Main Footer Content */}
        <div className="mt-[24px] grid grid-cols-1 gap-7 border-b border-white/20 pb-[24px] lg:mt-[30px] lg:grid-cols-12 lg:gap-8 lg:border-y lg:border-white/30 lg:py-[28px]">
          {/* Col 1: Brand, Refer & Earn, Socials */}
          <div className="flex flex-col gap-[16px] lg:col-span-4 lg:gap-[24px]">
            <div className="flex max-w-[345px] flex-col gap-[12px] lg:gap-[14px]">
              <div className="flex flex-col gap-[4px] lg:gap-[2px]">
                <span className="text-[20px] font-medium leading-[1.3] text-white lg:text-[34px] lg:font-semibold">
                  BBQ K Shop
                </span>
                <span className="text-[11px] font-normal tracking-[0.14em] text-[#FF0080] lg:text-[9.5px] lg:font-semibold lg:tracking-[0.22em]">
                  HEALTHY GLOWY SKIN
                </span>
              </div>
              <p className="text-[12px] font-normal leading-[1.5] text-white/60 lg:text-[12.5px] lg:text-[#D9C7D1]">
                Authentic Korean skincare and beauty, sourced for Bangladeshi
                skin. Curated formulas, honest ingredients, and glass-skin
                results you can actually see.
              </p>
            </div>

            {/* Refer & Earn Card */}
            <Link
              href="/refer-and-earn"
              className="flex h-[70px] w-full max-w-[360px] items-center justify-between gap-3 rounded-[8px] bg-[#D90D66] px-[10px] transition-colors hover:bg-[#c20b5b] lg:px-[12px]"
            >
              <div className="flex items-center gap-[10px]">
                <div className="flex size-[46px] shrink-0 items-center justify-center rounded-[8px] bg-white/20">
                  <img
                    src="/images/footer/bf873.svg"
                    alt=""
                    width={26}
                    height={26}
                  />
                </div>
                <div className="flex flex-col gap-[4px] leading-[1.3]">
                  <span className="text-[16px] font-medium text-white">
                    Refer &amp; Earn
                  </span>
                  <span className="text-[12px] font-normal text-white/80">
                    Friends get 5% off, you get 5% in points
                  </span>
                </div>
              </div>
              <img
                src="/images/footer/7f017.svg"
                alt=""
                width={14}
                height={17}
                className="-rotate-90 shrink-0"
              />
            </Link>

            {/* Social Links */}
            <div className="flex items-center gap-[15px]">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex size-[35px] items-center justify-center rounded-full border border-white transition-colors hover:border-[#FF0080] hover:bg-[#FF0080]/20"
                >
                  <img
                    src={social.icon}
                    alt=""
                    width={14}
                    height={14}
                    className="-scale-y-100"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: SHOP (2 columns on mobile, 1 column on desktop) */}
          <div className="flex flex-col gap-[16px] lg:col-span-2">
            <div className="inline-flex w-fit flex-col gap-[7px]">
              <h3 className="text-[16px] font-medium leading-[1.3] text-[#FF0080]">
                SHOP
              </h3>
              <span className="h-[2px] w-full rounded-[1px] bg-[#FF0080]" />
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-[12px] text-[14px] font-normal leading-[1.3] text-[#D9C7D1] lg:grid-cols-1">
              {SHOP_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#FF0080]"
                  >
                    <span className="size-1 shrink-0 rounded-full bg-[#D9C7D1]" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: CUSTOMER CARE (2 columns on mobile, 1 column on desktop) */}
          <div className="flex flex-col gap-[16px] lg:col-span-2">
            <div className="inline-flex w-fit flex-col gap-[7px]">
              <h3 className="text-[16px] font-medium leading-[1.3] text-[#FF0080]">
                CUSTOMER CARE
              </h3>
              <span className="h-[2px] w-full rounded-[1px] bg-[#FF0080]" />
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-[12px] text-[14px] font-normal leading-[1.3] text-[#D9C7D1] lg:grid-cols-1">
              {CUSTOMER_CARE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#FF0080]"
                  >
                    <span className="size-1 shrink-0 rounded-full bg-[#D9C7D1]" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: GET IN TOUCH & Newsletter */}
          <div className="flex flex-col gap-[20px] lg:col-span-4">
            <div className="inline-flex w-fit flex-col gap-[7px]">
              <h3 className="text-[16px] font-medium leading-[1.3] text-[#FF0080]">
                GET IN TOUCH
              </h3>
              <span className="h-[2px] w-full rounded-[1px] bg-[#FF0080]" />
            </div>

            <div className="flex flex-col gap-[12px] text-[14px] font-normal text-[#D9C7D1]">
              <a
                href="tel:+88017556465496"
                className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <img src="/images/footer/c343d.svg" alt="" width={18} height={18} />
                <span>+880017556465496</span>
              </a>
              <a
                href="mailto:bbqkshop@gmail.com"
                className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <img src="/images/footer/f1ece.svg" alt="" width={18} height={18} />
                <span>bbqkshop@gmail.com</span>
              </a>
              <div className="inline-flex items-center gap-2.5">
                <img src="/images/footer/c16ec.svg" alt="" width={18} height={18} />
                <span>Dhaka, Bangladesh</span>
              </div>
            </div>

            {/* Action Pills */}
            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
              <a
                href="https://wa.me/88017556465496"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[40px] items-center justify-center gap-2 rounded-full bg-[#FF0080] px-3 text-[13px] font-medium text-white transition-colors hover:bg-[#E00874] sm:px-5 sm:text-[14px]"
              >
                <Phone className="size-3.5 shrink-0 fill-current sm:size-4" strokeWidth={1.5} />
                <span className="whitespace-nowrap">Order on WhatsApp</span>
              </a>
              <a
                href="tel:+88017556465496"
                className="inline-flex h-[40px] items-center justify-center gap-2 rounded-full bg-[#FF0080] px-3 text-[13px] font-medium text-white transition-colors hover:bg-[#E00874] sm:px-5 sm:text-[14px]"
              >
                <Phone className="size-3.5 shrink-0 fill-current sm:size-4" strokeWidth={1.5} />
                <span className="whitespace-nowrap">Call Now</span>
              </a>
            </div>

            {/* Newsletter */}
            <div className="flex flex-col gap-[10px]">
              <p className="text-[14px] font-medium text-white">Newsletter</p>
              <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Enter email address"
                  aria-label="Enter email address"
                  className="h-[42px] min-w-0 flex-1 rounded-[8px] border border-white/25 bg-[#210D17] px-3.5 text-[13px] text-white placeholder-[#9E8C99] outline-none transition-colors focus:border-[#FF0080] sm:max-w-[230px]"
                />
                <button
                  type="submit"
                  className="h-[42px] shrink-0 rounded-[8px] bg-[#FF0080] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#E00874]"
                >
                  Submit
                </button>
              </form>
              {subscribed && (
                <p className="text-[12px] text-[#FF80BF]">
                  Thanks for subscribing!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-3.5 py-[20px] text-center text-[12.5px] text-[#D9C7D1] sm:flex-row sm:gap-4 sm:text-left">
          <p>© 2026 BBQ K Shop. All rights reserved.</p>

          <span className="inline-flex items-center rounded-full border border-white/40 px-4 py-1.5 text-[12.5px] text-white">
            Cash on Delivery available
          </span>

          <p>Developed by Digiline Tech</p>
        </div>

        {/* Bottom Decorative Pattern Strip */}
        {/* <div className="relative mt-2 grid grid-cols-1 overflow-hidden border-b-[6px] border-[#FF0080] sm:grid-cols-2">
          <div className="relative h-[78px] sm:h-[95px]">
            <Image
              src="/images/footer/685b5.png"
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <div className="relative hidden h-[95px] sm:block">
            <Image
              src="/images/footer/10462.png"
              alt=""
              fill
              sizes="50vw"
              className="object-cover object-center"
            />
          </div>
        </div> */}
      </div>
    </footer>
  );
}
