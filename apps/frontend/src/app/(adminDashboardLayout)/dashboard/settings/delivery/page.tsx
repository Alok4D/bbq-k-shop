"use client";

import { useState, type FormEvent } from "react";
import { Check, Truck } from "lucide-react";
import AdminPageHeader from "../../../_components/AdminPageHeader";

export default function AdminDeliverySettingsPage() {
  const [insideDhaka, setInsideDhaka] = useState("80");
  const [outsideDhaka, setOutsideDhaka] = useState("150");
  const [freeDeliveryEnabled, setFreeDeliveryEnabled] = useState(true);
  const [freeDeliveryMin, setFreeDeliveryMin] = useState("2000");
  const [estimatedDays, setEstimatedDays] = useState("1–3 Working Days");
  const [toast, setToast] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setToast("Delivery charge settings saved successfully.");
    setTimeout(() => setToast(null), 2600);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Delivery Settings"
        subtitle="Configure shipping rates for Inside Dhaka, Outside Dhaka, and free delivery rules."
        showControls={false}
      />

      {toast && (
        <div className="flex w-full items-center gap-2 rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]">
          <Check className="size-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex w-full flex-col gap-[20px] rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]"
      >
        <div className="flex items-center gap-2.5 border-b border-[#E7DEE3] pb-4">
          <span className="flex size-9 items-center justify-center rounded-[8px] bg-[#FAF4F7] text-[#FF0080]">
            <Truck className="size-4" />
          </span>
          <div>
            <h2 className="text-[15.5px] font-semibold text-[#292129]">
              Shipping Charges &amp; Thresholds
            </h2>
            <p className="text-[12.5px] text-[#6B616B]">
              Applied automatically on the Checkout page.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="inside-dhaka"
              className="text-[13px] font-medium text-[#292129]"
            >
              Inside Dhaka Charge (৳)
            </label>
            <input
              id="inside-dhaka"
              type="number"
              min={0}
              value={insideDhaka}
              onChange={(e) => setInsideDhaka(e.target.value)}
              required
              className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="outside-dhaka"
              className="text-[13px] font-medium text-[#292129]"
            >
              Outside Dhaka Charge (৳)
            </label>
            <input
              id="outside-dhaka"
              type="number"
              min={0}
              value={outsideDhaka}
              onChange={(e) => setOutsideDhaka(e.target.value)}
              required
              className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-[10px] border border-[#E7DEE3] bg-[#FAF4F7]/50 p-4">
          <div>
            <p className="text-[13.5px] font-medium text-[#292129]">
              Enable Free Delivery Threshold
            </p>
            <p className="text-[12px] text-[#6B616B]">
              Waive shipping fees when subtotal reaches the minimum amount.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={freeDeliveryEnabled}
            aria-label="Enable Free Delivery Threshold"
            onClick={() => setFreeDeliveryEnabled((prev) => !prev)}
            className={`relative h-[24px] w-[42px] shrink-0 cursor-pointer rounded-full transition-colors ${
              freeDeliveryEnabled ? "bg-[#FF0080]" : "bg-[#D9C7D1]"
            }`}
          >
            <span
              className={`absolute top-[3px] size-[18px] rounded-full bg-white shadow-sm transition-transform ${
                freeDeliveryEnabled ? "left-[21px]" : "left-[3px]"
              }`}
            />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
          {freeDeliveryEnabled && (
            <div className="flex flex-col gap-[6px]">
              <label
                htmlFor="free-delivery-min"
                className="text-[13px] font-medium text-[#292129]"
              >
                Free Delivery Minimum Order (৳)
              </label>
              <input
                id="free-delivery-min"
                type="number"
                min={0}
                value={freeDeliveryMin}
                onChange={(e) => setFreeDeliveryMin(e.target.value)}
                required
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
              />
            </div>
          )}

          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="estimated-days"
              className="text-[13px] font-medium text-[#292129]"
            >
              Estimated Delivery Time
            </label>
            <input
              id="estimated-days"
              type="text"
              value={estimatedDays}
              onChange={(e) => setEstimatedDays(e.target.value)}
              className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex h-[42px] cursor-pointer items-center justify-center rounded-[8px] bg-[#FF0080] px-[22px] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#e00070]"
          >
            Save Delivery Settings
          </button>
        </div>
      </form>
    </div>
  );
}
