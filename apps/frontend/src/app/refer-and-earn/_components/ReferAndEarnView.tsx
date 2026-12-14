"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  Copy,
  Gift,
  Share2,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";

const REFERRAL_CODE = "BBQGLOW200";

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Share Your Invite Code",
    description:
      "Send your unique referral code or link to friends via WhatsApp, Messenger, or Instagram.",
    icon: Share2,
  },
  {
    step: "02",
    title: "Friend Gets ৳200 Off",
    description:
      "Your friend enters the code at checkout and receives an instant ৳200 discount on their first order (৳1,200+).",
    icon: Gift,
  },
  {
    step: "03",
    title: "You Earn ৳200 Reward",
    description:
      "Once their order is delivered, ৳200 reward credit is unlocked in your account with zero limit on referrals.",
    icon: Wallet,
  },
];

const REWARD_TIERS = [
  { invites: "1 Friend", reward: "৳200 Credit", bonus: "Instant Reward" },
  { invites: "3 Friends", reward: "৳600 Credit", bonus: "+ Free Cleanser Mini" },
  { invites: "5 Friends", reward: "৳1,000 Credit", bonus: "+ VIP Free Delivery" },
  { invites: "10 Friends", reward: "৳2,200 Credit", bonus: "+ Full K-Beauty Gift Box" },
];

const FAQS = [
  {
    q: "How many friends can I refer to BBQ K Shop?",
    a: "There is no limit! Every new customer who completes their first order of ৳1,200 or above using your code unlocks another ৳200 credit for you.",
  },
  {
    q: "Where does my friend apply the referral code?",
    a: "During checkout on the Order Summary panel, there is a dedicated 'Referral Code' box alongside Promo Coupons.",
  },
  {
    q: "Can referral credits be combined with Winter Mega Sale prices?",
    a: "Yes! Your friend gets ৳200 off even on discounted Mega Sale items, and you can redeem accumulated credits toward any order.",
  },
];

export default function ReferAndEarnView() {
  const [copiedType, setCopiedType] = useState<"code" | "link" | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [friendCount, setFriendCount] = useState(3);

  function copyValue(type: "code" | "link") {
    const shareUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/login?ref=${REFERRAL_CODE}`
        : `https://bbqkshop.com/login?ref=${REFERRAL_CODE}`;

    const text = type === "code" ? REFERRAL_CODE : shareUrl;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2200);
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-10 lg:px-12 xl:px-16">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#FF0080] via-[#E50073] to-[#9E0B52] p-6 text-white sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-1.5 text-[12px] font-medium backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5" />
              BBQ K Shop Rewards Program
            </span>
            <h1 className="mt-4 text-[28px] font-semibold leading-tight sm:text-[42px]">
              Give ৳200, Get ৳200 for Every Glowing Friend
            </h1>
            <p className="mt-3 max-w-[560px] text-[14.5px] leading-relaxed text-white/90 sm:text-[16px]">
              Invite skincare lovers to experience 100% authentic Korean beauty.
              They save ৳200 on their first haul, and you earn ৳200 reward
              credit every time.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `Shop authentic K-Beauty at BBQ K Shop and get ৳200 off your first order with my code ${REFERRAL_CODE}!`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[14px] font-medium text-[#FF0080] transition hover:bg-[#FFF5FA]"
              >
                <Share2 className="h-4 w-4" />
                <span>Share on WhatsApp</span>
              </a>

              <Link
                href="/checkout"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-3 text-[14px] font-medium text-white transition hover:bg-white/20"
              >
                <span>Redeem at Checkout</span>
              </Link>
            </div>
          </div>

          {/* Code Card */}
          <div className="lg:col-span-5">
            <div className="rounded-[20px] bg-white p-5 text-[#292129] shadow-lg sm:p-6">
              <p className="text-[12px] font-medium uppercase tracking-wider text-[#FF0080]">
                Your Personal Invite Code
              </p>

              <div className="mt-3 flex items-center justify-between rounded-[12px] border border-dashed border-[#FF0080]/50 bg-[#FFF5FA] px-4 py-3">
                <span className="font-mono text-[20px] font-bold tracking-widest text-[#292129] sm:text-[22px]">
                  {REFERRAL_CODE}
                </span>
                <button
                  type="button"
                  onClick={() => copyValue("code")}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#FF0080] px-4 py-1.5 text-[12.5px] font-medium text-white transition hover:bg-[#e50073]"
                >
                  {copiedType === "code" ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => copyValue("link")}
                className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[#333333]/18 bg-white py-2.5 text-[13.5px] font-medium text-[#333333] transition hover:border-[#FF0080] hover:text-[#FF0080]"
              >
                {copiedType === "link" ? (
                  <>
                    <Check className="h-4 w-4 text-[#22A06B]" />
                    <span className="text-[#22A06B]">Invite Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Shareable Invite Link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mt-12">
        <div className="mb-6 text-center">
          <p className="text-[13px] font-medium uppercase tracking-wider text-[#FF0080]">
            Simple 3-Step Process
          </p>
          <h2 className="mt-1 text-[24px] font-semibold text-[#1E1E1E] sm:text-[32px]">
            How <span className="text-[#FF0080]">Refer &amp; Earn</span> Works
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {HOW_IT_WORKS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-[18px] border border-[#333333]/14 bg-[#FFF9FC] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-[#FFE6F2] text-[#FF0080]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-[28px] font-bold text-[#FF0080]/20">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-4 text-[18px] font-semibold text-[#292129]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#52454D]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Calculator & Tiers */}
      <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-[20px] border border-[#333333]/16 bg-white p-6 lg:col-span-5">
          <div className="flex items-center gap-2 text-[#FF0080]">
            <Users className="h-5 w-5" />
            <span className="text-[13px] font-semibold uppercase tracking-wider">
              Earnings Estimator
            </span>
          </div>
          <h3 className="mt-2 text-[22px] font-semibold text-[#1E1E1E]">
            See how much you can save
          </h3>
          <p className="mt-1 text-[13.5px] text-[#52454D]">
            Slide to estimate your total rewards from inviting friends.
          </p>

          <div className="mt-6">
            <div className="flex items-center justify-between text-[14px] font-medium">
              <span>Friends Invited:</span>
              <span className="text-[#FF0080]">{friendCount} Friends</span>
            </div>
            <input
              type="range"
              min={1}
              max={20}
              value={friendCount}
              onChange={(e) => setFriendCount(Number(e.target.value))}
              aria-label="Number of friends invited"
              className="mt-3 w-full accent-[#FF0080]"
            />
          </div>

          <div className="mt-6 rounded-[14px] bg-[#FDEFF6] p-4 text-center">
            <p className="text-[13px] text-[#52454D]">Estimated Reward Credit</p>
            <p className="mt-1 text-[34px] font-bold text-[#FF0080]">
              ৳{(friendCount * 200).toLocaleString()}
            </p>
          </div>
        </div>

        <div className="rounded-[20px] border border-[#333333]/16 bg-white p-6 lg:col-span-7">
          <h3 className="text-[20px] font-semibold text-[#1E1E1E]">
            Milestone Bonus Tiers
          </h3>
          <p className="mt-1 text-[13.5px] text-[#52454D]">
            Unlock extra skincare perks when your circle joins BBQ K Shop.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {REWARD_TIERS.map((tier) => (
              <div
                key={tier.invites}
                className="flex flex-col justify-between rounded-[14px] border border-[#FF0080]/20 bg-[#FFF9FC] p-4"
              >
                <span className="text-[12.5px] font-medium text-[#52454D]">
                  {tier.invites}
                </span>
                <p className="mt-1 text-[20px] font-semibold text-[#FF0080]">
                  {tier.reward}
                </p>
                <span className="mt-1 text-[12.5px] font-medium text-[#16A34A]">
                  {tier.bonus}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-12 rounded-[20px] border border-[#333333]/14 bg-white p-6 sm:p-8">
        <h2 className="text-[22px] font-semibold text-[#1E1E1E]">
          Frequently Asked <span className="text-[#FF0080]">Questions</span>
        </h2>
        <div className="mt-4 divide-y divide-[#333333]/10">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className="py-3.5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-[15px] font-medium text-[#292129] hover:text-[#FF0080]"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isOpen ? "rotate-180 text-[#FF0080]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2 text-[14px] leading-relaxed text-[#52454D]">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
