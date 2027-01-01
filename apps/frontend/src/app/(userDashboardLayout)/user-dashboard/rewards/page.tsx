"use client";

import { useState } from "react";
import { Check, Clock, Copy, Gift, Share2, Sparkles, Users } from "lucide-react";
import UserPageHeader from "../../_components/UserPageHeader";
import UserStatusBadge from "../../_components/UserStatusBadge";
import {
  INITIAL_POINT_TRANSACTIONS,
  INITIAL_USER_REFERRAL,
  REDEEMABLE_PRODUCTS,
  type PointTransactionItem,
} from "../../_components/userDashboardData";

export default function UserRewardsPage() {
  const [availablePoints, setAvailablePoints] = useState(
    INITIAL_USER_REFERRAL.availablePoints,
  );
  const [transactions, setTransactions] = useState<PointTransactionItem[]>(
    INITIAL_POINT_TRANSACTIONS,
  );
  const [copiedType, setCopiedType] = useState<"code" | "link" | null>(null);
  const [claimMessage, setClaimMessage] = useState<string | null>(null);

  const handleCopy = (type: "code" | "link") => {
    const shareUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/login?ref=${INITIAL_USER_REFERRAL.code}`
        : `https://bbqkshop.com/login?ref=${INITIAL_USER_REFERRAL.code}`;
    const text = type === "code" ? INITIAL_USER_REFERRAL.code : shareUrl;

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleClaimProduct = (product: (typeof REDEEMABLE_PRODUCTS)[number]) => {
    if (availablePoints < product.pointsCost) return;

    setAvailablePoints((prev) => prev - product.pointsCost);
    const newTx: PointTransactionItem = {
      id: `pt-${Date.now()}`,
      date: "Today",
      description: `Redeemed: ${product.name}`,
      orderId: `GMK-${Math.floor(100000 + Math.random() * 900000)}`,
      points: -product.pointsCost,
      status: "Redeemed",
      tone: "purple",
    };
    setTransactions((prev) => [newTx, ...prev]);
    setClaimMessage(
      `Congratulations! "${product.name}" has been claimed for ৳0 (${product.pointsCost} pts). Check My Orders for tracking.`,
    );
    setTimeout(() => setClaimMessage(null), 4500);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <UserPageHeader
        title="Rewards & Referral"
        subtitle="Share your referral code to earn product points and claim K-Beauty products for free."
      />

      {claimMessage && (
        <div className="flex items-center justify-between gap-3 rounded-[12px] border border-[#BBF7D0] bg-[#ECFDF3] px-[18px] py-[14px] text-[13.5px] font-medium text-[#15803D]">
          <span>{claimMessage}</span>
        </div>
      )}

      {/* Top Row: Referral Code Card + Points Wallet */}
      <div className="grid grid-cols-1 gap-[16px] xl:grid-cols-[1.4fr_1fr]">
        {/* Referral Code Card */}
        <section className="flex flex-col justify-between gap-5 rounded-[12px] border border-[#FF0080]/20 bg-gradient-to-br from-[#FFE6F2] via-[#FFF5FA] to-white p-[24px]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11.5px] font-semibold uppercase tracking-wider text-[#FF0080] ring-1 ring-[#FF0080]/20">
                <Share2 className="size-3.5" />
                <span>Invite &amp; Earn Points</span>
              </span>
              <h2 className="mt-3 text-[20px] font-semibold text-[#292129]">
                Your Personal Referral Code
              </h2>
              <p className="mt-1 text-[13.5px] text-[#6B616B]">
                Share this code with friends. When they apply it at checkout and
                their order is delivered, you earn the product&apos;s referral
                points.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-[12px]">
            <div className="flex h-[46px] items-center gap-[12px] rounded-[10px] border border-[#E7DEE3] bg-white px-[16px]">
              <span className="text-[16px] font-bold tracking-wider text-[#292129]">
                {INITIAL_USER_REFERRAL.code}
              </span>
              <button
                type="button"
                onClick={() => handleCopy("code")}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] bg-[#FAF4F7] px-2.5 py-1 text-[12px] font-medium text-[#FF0080] transition-colors hover:bg-[#FF0080] hover:text-white"
              >
                {copiedType === "code" ? (
                  <>
                    <Check className="size-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleCopy("link")}
              className="inline-flex h-[46px] cursor-pointer items-center gap-2 rounded-[10px] bg-[#FF0080] px-[18px] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#E00874]"
            >
              {copiedType === "link" ? (
                <>
                  <Check className="size-4" />
                  <span>Invite Link Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="size-4" />
                  <span>Copy Invite Link</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Points Wallet */}
        <section className="grid grid-cols-1 gap-[12px] sm:grid-cols-3 xl:grid-cols-1">
          <div className="flex items-center justify-between rounded-[12px] border border-[#E7DEE3] bg-white p-[18px]">
            <div>
              <p className="text-[12.5px] font-medium text-[#6B616B]">
                Available Points
              </p>
              <p className="mt-1 text-[24px] font-semibold text-[#FF0080]">
                {availablePoints} pts
              </p>
            </div>
            <span className="flex size-[40px] items-center justify-center rounded-[10px] bg-[#FAF4F7] text-[#FF0080]">
              <Gift className="size-5" />
            </span>
          </div>

          <div className="flex items-center justify-between rounded-[12px] border border-[#E7DEE3] bg-white p-[18px]">
            <div>
              <p className="text-[12.5px] font-medium text-[#6B616B]">
                Pending Points (In Transit)
              </p>
              <p className="mt-1 text-[20px] font-semibold text-[#292129]">
                {INITIAL_USER_REFERRAL.pendingPoints} pts
              </p>
            </div>
            <span className="flex size-[40px] items-center justify-center rounded-[10px] bg-[#FFF8E8] text-[#F59E0B]">
              <Clock className="size-5" />
            </span>
          </div>

          <div className="flex items-center justify-between rounded-[12px] border border-[#E7DEE3] bg-white p-[18px]">
            <div>
              <p className="text-[12.5px] font-medium text-[#6B616B]">
                Referred Orders
              </p>
              <p className="mt-1 text-[20px] font-semibold text-[#292129]">
                {INITIAL_USER_REFERRAL.totalReferredOrders} Friends
              </p>
            </div>
            <span className="flex size-[40px] items-center justify-center rounded-[10px] bg-[#EFF6FF] text-[#2E90FA]">
              <Users className="size-5" />
            </span>
          </div>
        </section>
      </div>

      {/* Redeem Free Products Grid */}
      <section className="flex flex-col gap-[16px]">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[18px] font-semibold text-[#292129]">
              Redeem Free Products with Points
            </h2>
            <p className="text-[13px] text-[#6B616B]">
              Once your available points reach a product&apos;s requirement, you
              can claim it for ৳0.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 xl:grid-cols-4">
          {REDEEMABLE_PRODUCTS.map((product) => {
            const canRedeem = availablePoints >= product.pointsCost;
            const remaining = Math.max(0, product.pointsCost - availablePoints);

            return (
              <article
                key={product.id}
                className="flex flex-col justify-between rounded-[12px] border border-[#E7DEE3] bg-white p-[16px]"
              >
                <div>
                  <div className="relative flex h-[150px] items-center justify-center overflow-hidden rounded-[10px] bg-[#FAF4F7] p-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-auto object-contain"
                    />
                    <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-[#290D1A] px-2.5 py-1 text-[11px] font-semibold text-white">
                      <Sparkles className="size-3 text-[#FF0080]" />
                      {product.pointsCost} pts
                    </span>
                  </div>

                  <p className="mt-3 text-[12px] font-medium text-[#FF0080]">
                    {product.brand}
                  </p>
                  <h3 className="mt-0.5 line-clamp-2 text-[14px] font-medium text-[#292129]">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-[12px] text-[#9E8C99]">
                    Value: <span className="line-through">৳{product.originalPrice}</span>{" "}
                    <span className="font-semibold text-[#15803D]">Free</span>
                  </p>
                </div>

                <button
                  type="button"
                  disabled={!canRedeem}
                  onClick={() => handleClaimProduct(product)}
                  className={`mt-4 flex h-[40px] w-full items-center justify-center rounded-[8px] text-[13px] font-semibold transition-colors ${
                    canRedeem
                      ? "cursor-pointer bg-[#FF0080] text-white hover:bg-[#e00070]"
                      : "cursor-not-allowed border border-[#E7DEE3] bg-[#FAF4F7] text-[#9E8C99]"
                  }`}
                >
                  {canRedeem
                    ? `Claim Free (${product.pointsCost} pts)`
                    : `Need ${remaining} more pts`}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Points History Table */}
      <section className="rounded-[12px] border border-[#E7DEE3] bg-white">
        <div className="border-b border-[#E7DEE3] px-[20px] py-[16px]">
          <h2 className="text-[16px] font-semibold text-[#292129]">
            Points &amp; Referral History
          </h2>
          <p className="text-[12.5px] text-[#6B616B]">
            Detailed log of earned, pending, and redeemed referral points.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[#E7DEE3] bg-[#FAF4F7]/60 text-[12px] font-semibold text-[#6B616B]">
                <th className="px-[20px] py-[12px]">Date</th>
                <th className="px-[20px] py-[12px]">Activity</th>
                <th className="px-[20px] py-[12px]">Order ID</th>
                <th className="px-[20px] py-[12px]">Points</th>
                <th className="px-[20px] py-[12px]">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7DEE3]">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-[#FAF4F7]/40">
                  <td className="px-[20px] py-[14px] text-[#6B616B]">
                    {tx.date}
                  </td>
                  <td className="px-[20px] py-[14px] font-medium text-[#292129]">
                    {tx.description}
                  </td>
                  <td className="px-[20px] py-[14px] text-[#6B616B]">
                    {tx.orderId ? `#${tx.orderId}` : "—"}
                  </td>
                  <td
                    className={`px-[20px] py-[14px] font-semibold ${
                      tx.points > 0 ? "text-[#15803D]" : "text-[#6D28D9]"
                    }`}
                  >
                    {tx.points > 0 ? `+${tx.points}` : tx.points} pts
                  </td>
                  <td className="px-[20px] py-[14px]">
                    <UserStatusBadge label={tx.status} tone={tx.tone} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
