import Link from "next/link";
import {
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "100% Authentic K-Beauty",
    description:
      "Every cleanser, serum, toner, and sunscreen is sourced directly from verified Korean brand partners with zero counterfeits.",
  },
  {
    icon: Sparkles,
    title: "Curated for Bangladeshi Skin",
    description:
      "Humid monsoons, harsh UV, and pollution require tailored hydration and barrier care. We handpick formulas tested for local climates.",
  },
  {
    icon: Truck,
    title: "Fast Nationwide Delivery",
    description:
      "1–2 business days inside Dhaka and 2–4 days nationwide with Cash on Delivery and careful temperature-safe packaging.",
  },
  {
    icon: CheckCircle2,
    title: "Honest Routine Guidance",
    description:
      "Unsure what fits your skin? Use our free Glow AI scanner, Skin Quiz, or book a 1-on-1 beauty consultation anytime.",
  },
];

const STATS = [
  { value: "100%", label: "Original Korean Imports" },
  { value: "50+", label: "Trusted K-Beauty Brands" },
  { value: "24–48h", label: "Dhaka Express Dispatch" },
  { value: "7 Days", label: "Damage & Wrong-Item Claim" },
];

export default function AboutPageView() {
  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      {/* Story & Quick Links Card */}
      <section className="grid grid-cols-1 gap-6 rounded-[16px] border border-[#E7DEE3] bg-white p-5 sm:p-8 lg:grid-cols-[1.25fr_1fr] lg:items-center">
        <div className="flex flex-col gap-4">
          <span className="w-fit rounded-full bg-[#FFE6F2] px-3 py-1 text-[12px] font-semibold text-[#FF0080]">
            OUR STORY
          </span>
          <h2 className="text-[22px] font-semibold leading-[1.3] text-[#292129] sm:text-[26px]">
            Bringing Authentic Korean Skincare Within Everyone&apos;s Reach in
            Bangladesh
          </h2>
          <p className="text-[14px] leading-[1.7] text-[#52454D] sm:text-[15px]">
            BBQ K Shop started with one clear goal: to eliminate guesswork and
            fake skincare from the Bangladeshi beauty market. We partner
            directly with authorized distributors of COSRX, ANUA, SKIN1004,
            Beauty of Joseon, Jumiso, Laneige, and Kundal so you always get
            fresh batch-verified products at fair prices.
          </p>
          <p className="text-[14px] leading-[1.7] text-[#52454D] sm:text-[15px]">
            Whether you&apos;re building your very first 3-step routine or
            targeting stubborn dark spots, acne, or dehydration, our team is
            committed to transparent ingredients and real glass-skin results.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/glow-ai"
              className="inline-flex h-[42px] items-center justify-center rounded-full bg-[#FF0080] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#E00874]"
            >
              Try Glow AI Analysis
            </Link>
            <Link
              href="/stores"
              className="inline-flex h-[42px] items-center justify-center gap-2 rounded-full border border-[#E7DEE3] bg-[#FFF5FA] px-5 text-[14px] font-medium text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
            >
              <MapPin className="size-4 text-[#FF0080]" />
              <span>Visit Dhanmondi Store</span>
            </Link>
          </div>
        </div>

        {/* Highlights Box */}
        <div className="grid grid-cols-2 gap-3.5 rounded-[16px] border border-[#FF0080]/15 bg-[#FFF5FA] p-4 sm:p-6">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col justify-center rounded-[12px] bg-white p-4 shadow-2xs"
            >
              <span className="text-[24px] font-bold text-[#FF0080] sm:text-[28px]">
                {stat.value}
              </span>
              <span className="mt-1 text-[12.5px] font-medium text-[#52454D]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Core Pillars */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex flex-col gap-3 rounded-[16px] border border-[#E7DEE3] bg-white p-5 transition-colors hover:border-[#FF0080]/40"
            >
              <span className="flex size-[42px] items-center justify-center rounded-[10px] bg-[#FFE6F2] text-[#FF0080]">
                <Icon className="size-5" strokeWidth={1.9} />
              </span>
              <h3 className="text-[16px] font-semibold text-[#292129]">
                {item.title}
              </h3>
              <p className="text-[13.5px] leading-[1.6] text-[#52454D]">
                {item.description}
              </p>
            </div>
          );
        })}
      </section>
    </div>
  );
}
