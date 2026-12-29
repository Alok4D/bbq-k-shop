"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AdminPageHeader from "../../../_components/AdminPageHeader";
import type { CouponAppliesTo, CouponRow } from "./couponsData";

interface CouponFormViewProps {
  mode: "create" | "edit";
  initialCoupon?: CouponRow;
}

const APPLIES_OPTIONS: CouponAppliesTo[] = [
  "All Products",
  "Specific Category",
  "Specific Products",
];

const PREVIEW_SUBTOTAL = 2070;

export default function CouponFormView({
  mode,
  initialCoupon,
}: CouponFormViewProps) {
  const router = useRouter();
  const isEdit = mode === "edit";

  const [code, setCode] = useState(initialCoupon?.code ?? "");
  const [description, setDescription] = useState(
    initialCoupon?.description ?? "",
  );
  const [discountValue, setDiscountValue] = useState(
    String(initialCoupon?.discountValue ?? 10),
  );
  const [discountUnit, setDiscountUnit] = useState<"percent" | "amount">(
    initialCoupon?.type === "Fixed" ? "amount" : "percent",
  );
  const [minOrder, setMinOrder] = useState(initialCoupon?.minOrder ?? "");
  const [usageLimit, setUsageLimit] = useState(
    initialCoupon?.limit != null ? initialCoupon.limit.toLocaleString() : "",
  );
  const [expiryDate, setExpiryDate] = useState(initialCoupon?.expiryIso ?? "");
  const [appliesTo, setAppliesTo] = useState<CouponAppliesTo>(
    initialCoupon?.appliesTo ?? "All Products",
  );
  const [active, setActive] = useState(
    initialCoupon ? initialCoupon.status === "Active" : true,
  );
  const [toast, setToast] = useState<string | null>(null);

  const numericDiscount = Math.max(0, Number(discountValue) || 0);
  const computedDiscount =
    discountUnit === "percent"
      ? Math.round((PREVIEW_SUBTOTAL * Math.min(100, numericDiscount)) / 100)
      : Math.min(PREVIEW_SUBTOTAL, numericDiscount);
  const previewTotal = Math.max(0, PREVIEW_SUBTOTAL - computedDiscount);
  const previewCode = code.trim().toUpperCase() || "YOURCODE";
  const appliedLabel =
    discountUnit === "percent"
      ? `${Math.min(100, numericDiscount)}% off applied`
      : `৳${numericDiscount.toLocaleString()} off applied`;

  const showNotice = (msg: string, redirect = false) => {
    setToast(msg);
    setTimeout(() => {
      setToast(null);
      if (redirect) router.push("/dashboard/coupons");
    }, 1100);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title={isEdit ? "Edit Coupon" : "Create Coupon"}
        subtitle={
          isEdit
            ? "Change the coupon — the update applies to new checkouts only"
            : "Set up a new discount code for your customers"
        }
        showControls={false}
      />

      {toast && (
        <div
          role="status"
          className="rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]"
        >
          {toast}
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-[24px] xl:grid-cols-[minmax(0,712fr)_minmax(320px,388fr)]">
        {/* Left Column: Coupon Details */}
        <section className="flex flex-col gap-[20px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:p-[24px]">
          <div className="flex items-center gap-[10px]">
            <span
              className="h-[20px] w-[4px] shrink-0 rounded-full bg-[#FF0080]"
              aria-hidden="true"
            />
            <h2 className="text-[18px] font-semibold leading-normal text-[#292129]">
              Coupon Details
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2">
            <label className="flex flex-col gap-[8px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Coupon Code
              </span>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="e.g. WINTER10"
                className="h-[44px] w-full rounded-[8px] border border-[#9E8C99] bg-white px-[15px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-[8px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Description
              </span>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What is this coupon for?"
                className="h-[44px] w-full rounded-[8px] border border-[#9E8C99] bg-white px-[15px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-[8px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Discount
              </span>
              <div className="flex items-center gap-[8px]">
                <input
                  type="number"
                  min={0}
                  value={discountValue}
                  onChange={(e) => setDiscountValue(e.target.value)}
                  className="h-[44px] min-w-0 flex-1 rounded-[8px] border border-[#9E8C99] bg-white px-[15px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
                />
                <div className="inline-flex h-[44px] shrink-0 overflow-hidden rounded-[8px] border border-[#9E8C99]">
                  <button
                    type="button"
                    onClick={() => setDiscountUnit("percent")}
                    className={`w-[44px] cursor-pointer text-[14px] font-semibold transition-colors ${
                      discountUnit === "percent"
                        ? "bg-[#FF0080] text-white"
                        : "bg-white text-[#292129]"
                    }`}
                  >
                    %
                  </button>
                  <button
                    type="button"
                    onClick={() => setDiscountUnit("amount")}
                    className={`w-[44px] cursor-pointer text-[14px] font-semibold transition-colors ${
                      discountUnit === "amount"
                        ? "bg-[#FF0080] text-white"
                        : "bg-white text-[#292129]"
                    }`}
                  >
                    ৳
                  </button>
                </div>
              </div>
            </div>

            <label className="flex flex-col gap-[8px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Minimum Order Amount
              </span>
              <input
                type="text"
                value={minOrder}
                onChange={(e) => setMinOrder(e.target.value)}
                placeholder="No minimum"
                className="h-[44px] w-full rounded-[8px] border border-[#9E8C99] bg-white px-[15px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-[6px]">
              <label className="flex flex-col gap-[8px]">
                <span className="text-[12.5px] font-medium text-[#292129]">
                  Usage Limit
                </span>
                <input
                  type="text"
                  value={usageLimit}
                  onChange={(e) => setUsageLimit(e.target.value)}
                  placeholder="e.g. 1,000"
                  className="h-[44px] w-full rounded-[8px] border border-[#9E8C99] bg-white px-[15px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
                />
              </label>
              <p className="text-[12px] text-[#9E8C99]">
                {isEdit && initialCoupon
                  ? `${initialCoupon.uses} used so far`
                  : "Leave empty for no limit"}
              </p>
            </div>

            <label className="flex flex-col gap-[8px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Expiry Date
              </span>
              <input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="h-[44px] w-full cursor-pointer rounded-[8px] border border-[#9E8C99] bg-white px-[15px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
          </div>

          <div className="flex flex-col gap-[8px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Applies To
            </span>
            <div className="flex flex-wrap items-center gap-[10px]">
              {APPLIES_OPTIONS.map((opt) => {
                const selected = appliesTo === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAppliesTo(opt)}
                    className={`inline-flex h-[40px] cursor-pointer items-center gap-[8px] rounded-[8px] border px-[14px] text-[13px] font-medium transition-colors ${
                      selected
                        ? "border-[#FF0080] bg-[#FFF8FB] text-[#292129]"
                        : "border-[#9E8C99] bg-white text-[#292129] hover:border-[#FF0080]"
                    }`}
                  >
                    <span
                      className={`flex size-[16px] shrink-0 items-center justify-center rounded-full border-2 ${
                        selected ? "border-[#FF0080]" : "border-[#9E8C99]"
                      }`}
                    >
                      {selected && (
                        <span className="size-[8px] rounded-full bg-[#FF0080]" />
                      )}
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right Column: Status, Live Preview, CTAs */}
        <div className="flex flex-col gap-[20px]">
          {/* Status Card */}
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[21px]">
            <div className="flex items-center gap-[10px]">
              <span
                className="h-[20px] w-[4px] shrink-0 rounded-full bg-[#FF0080]"
                aria-hidden="true"
              />
              <h2 className="text-[18px] font-semibold leading-normal text-[#292129]">
                Status
              </h2>
            </div>

            <div className="flex items-center justify-between py-2">
              <span className="text-[14px] font-medium text-[#292129]">
                {active ? "Active" : "Paused"}
              </span>

              <button
                type="button"
                role="switch"
                aria-checked={active}
                aria-label="Toggle coupon status"
                onClick={() => setActive((prev) => !prev)}
                className={`relative h-[24px] w-[42px] cursor-pointer rounded-full transition-colors ${
                  active ? "bg-[#FF0080]" : "bg-[#D9C7D1]"
                }`}
              >
                <span
                  className={`absolute top-[3px] size-[18px] rounded-full bg-white shadow-sm transition-transform ${
                    active ? "left-[21px]" : "left-[3px]"
                  }`}
                />
              </button>
            </div>

            <p className="text-[12px] leading-snug text-[#6B616B]">
              {active
                ? "Customers can use this code at checkout while it is active."
                : "This coupon is paused and cannot be used at checkout."}
            </p>
          </section>

          {/* Checkout Preview Card */}
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[21px]">
            <div className="flex items-center gap-[10px]">
              <span
                className="h-[20px] w-[4px] shrink-0 rounded-full bg-[#FF0080]"
                aria-hidden="true"
              />
              <h2 className="text-[18px] font-semibold leading-normal text-[#292129]">
                Checkout Preview
              </h2>
            </div>

            <div className="flex flex-col gap-[12px] rounded-[10px] bg-[#FFF0F6] p-[16px]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex h-[28px] items-center rounded-[6px] border border-[#FF0080] bg-white px-[11px] text-[12px] font-semibold text-[#FF0080]">
                  {previewCode}
                </span>
                <span className="text-[13px] font-semibold text-[#15803D]">
                  {appliedLabel}
                </span>
              </div>

              <div className="flex items-center justify-between text-[13px]">
                <span className="text-[#6B616B]">Subtotal</span>
                <span className="font-medium text-[#292129]">
                  ৳{PREVIEW_SUBTOTAL.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between text-[13px]">
                <span className="text-[#6B616B]">Discount</span>
                <span className="font-medium text-[#292129]">
                  − ৳{computedDiscount.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between text-[13px]">
                <span className="font-medium text-[#292129]">Total</span>
                <span className="text-[16px] font-semibold text-[#FF0080]">
                  ৳{previewTotal.toLocaleString()}
                </span>
              </div>
            </div>
          </section>

          {/* Action Buttons */}
          <button
            type="button"
            onClick={() =>
              showNotice(
                isEdit
                  ? `Coupon ${previewCode} updated successfully.`
                  : `Coupon ${previewCode} created successfully.`,
                true,
              )
            }
            className="h-[48px] w-full cursor-pointer rounded-[10px] bg-[#FF0080] text-[14.5px] font-semibold text-white transition-colors hover:bg-[#E00070]"
          >
            {isEdit ? "Save Changes" : "Create Coupon"}
          </button>

          {isEdit ? (
            <button
              type="button"
              onClick={() =>
                showNotice(`Coupon ${previewCode} deleted.`, true)
              }
              className="h-[48px] w-full cursor-pointer rounded-[10px] border border-[#C7B8C1] bg-white text-[14.5px] font-semibold text-[#F04438] transition-colors hover:border-[#F04438] hover:bg-[#FEF2F2]"
            >
              Delete Coupon
            </button>
          ) : (
            <button
              type="button"
              onClick={() =>
                showNotice(`Coupon ${previewCode} saved as draft.`, true)
              }
              className="h-[48px] w-full cursor-pointer rounded-[10px] border border-[#C7B8C1] bg-white text-[14.5px] font-semibold text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
            >
              Save as Draft
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
