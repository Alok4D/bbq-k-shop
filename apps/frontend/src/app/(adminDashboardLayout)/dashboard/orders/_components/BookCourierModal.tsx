"use client";

import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { COURIER_OPTIONS, type OrderRow } from "./ordersData";

interface BookCourierModalProps {
  open: boolean;
  order: OrderRow | null;
  onClose: () => void;
}

const DELIVERY_AREAS = [
  { label: "Inside Dhaka · ৳60", fee: 60 },
  { label: "Outside Dhaka · ৳120", fee: 120 },
  { label: "Sub-Urban Dhaka · ৳90", fee: 90 },
] as const;

const WEIGHTS = ["0.5 kg", "1.0 kg", "1.5 kg", "2.0 kg", "3.0 kg"] as const;

export default function BookCourierModal({
  open,
  order,
  onClose,
}: BookCourierModalProps) {
  const [step, setStep] = useState<"form" | "success">("form");
  const [selectedCourier, setSelectedCourier] = useState("pathao");
  const [address, setAddress] = useState(
    "House 12, Road 5, Dhanmondi, Dhaka",
  );
  const [areaIdx, setAreaIdx] = useState(0);
  const [weight, setWeight] = useState("0.5 kg");

  useEffect(() => {
    if (open) {
      setStep("form");
      setSelectedCourier("pathao");
      setAddress(order?.address ?? "House 12, Road 5, Dhanmondi, Dhaka");
      setAreaIdx(0);
      setWeight("0.5 kg");
    }
  }, [open, order]);

  if (!open) return null;

  const activeOrder = order ?? {
    id: "#10482",
    customer: "Nusrat Jahan",
    phone: "01712-345678",
    amount: 1710,
  };

  const courier =
    COURIER_OPTIONS.find((c) => c.id === selectedCourier) ?? COURIER_OPTIONS[0]!;
  const area = DELIVERY_AREAS[areaIdx] ?? DELIVERY_AREAS[0]!;
  const codAmount = activeOrder.amount || 1710;
  const deliveryCharge = area.fee;
  const codFee = Math.round(codAmount * 0.01);
  const totalCharge = deliveryCharge + codFee;

  const trackingPrefix = courier.id.slice(0, 3).toUpperCase();
  const trackingId = `${trackingPrefix}-884120`;
  const consignmentNo = "CN-20261130-452";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={step === "form" ? "Book Courier" : "Courier Booked"}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[560px] rounded-[16px] bg-white p-[24px] shadow-2xl sm:p-[28px]"
        onClick={(e) => e.stopPropagation()}
      >
        {step === "form" ? (
          <div className="flex flex-col gap-[20px]">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[20px] font-semibold leading-normal text-[#292129]">
                  Book Courier
                </h2>
                <p className="mt-0.5 text-[12.5px] font-normal text-[#6B616B]">
                  Order {activeOrder.id} · {activeOrder.customer} ·{" "}
                  {activeOrder.phone}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-[#6B616B] transition-colors hover:bg-[#FAF4F7] hover:text-[#292129]"
              >
                <X className="size-4.5" />
              </button>
            </div>

            {/* Select Courier */}
            <div className="flex flex-col gap-[10px]">
              <p className="text-[13.5px] font-semibold text-[#292129]">
                Select Courier
              </p>
              <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                {COURIER_OPTIONS.map((item) => {
                  const selected = item.id === selectedCourier;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedCourier(item.id)}
                      className={`flex cursor-pointer items-center gap-[12px] rounded-[10px] border p-[14px] text-left transition-colors ${
                        selected
                          ? "border-[#FF0080] bg-[#FFF8FB]"
                          : "border-[#E7DEE3] bg-white hover:border-[#D9C7D1]"
                      }`}
                    >
                      <span
                        className={`flex size-[20px] shrink-0 items-center justify-center rounded-full border-2 ${
                          selected ? "border-[#FF0080]" : "border-[#9E8C99]"
                        }`}
                      >
                        {selected && (
                          <span className="size-[10px] rounded-full bg-[#FF0080]" />
                        )}
                      </span>
                      <div className="min-w-0 leading-normal">
                        <p className="text-[14px] font-semibold text-[#292129]">
                          {item.name}
                        </p>
                        <p className="text-[12px] text-[#6B616B]">
                          ৳{item.charge} · {item.eta}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Delivery Details */}
            <div className="flex flex-col gap-[12px]">
              <p className="text-[13.5px] font-semibold text-[#292129]">
                Delivery Details
              </p>

              <label className="flex flex-col gap-[6px]">
                <span className="text-[12px] font-medium text-[#6B616B]">
                  Customer Address
                </span>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="h-[44px] w-full rounded-[8px] border border-[#D9C7D1] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                <label className="flex flex-col gap-[6px]">
                  <span className="text-[12px] font-medium text-[#6B616B]">
                    Delivery Area
                  </span>
                  <select
                    value={areaIdx}
                    onChange={(e) => setAreaIdx(Number(e.target.value))}
                    className="h-[44px] w-full cursor-pointer rounded-[8px] border border-[#D9C7D1] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
                  >
                    {DELIVERY_AREAS.map((opt, idx) => (
                      <option key={opt.label} value={idx}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-[6px]">
                  <span className="text-[12px] font-medium text-[#6B616B]">
                    Parcel Weight
                  </span>
                  <select
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="h-[44px] w-full cursor-pointer rounded-[8px] border border-[#D9C7D1] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
                  >
                    {WEIGHTS.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            {/* Charge Breakdown */}
            <div className="flex flex-col gap-[10px] rounded-[10px] bg-[#FFF0F6] p-[16px] text-[13.5px]">
              <div className="flex items-center justify-between text-[#6B616B]">
                <span>COD Amount</span>
                <span className="font-medium text-[#292129]">
                  ৳{codAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#6B616B]">
                <span>Delivery Charge</span>
                <span className="font-medium text-[#292129]">
                  ৳{deliveryCharge}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#6B616B]">
                <span>COD Fee (1%)</span>
                <span className="font-medium text-[#292129]">৳{codFee}</span>
              </div>
              <div className="my-0.5 h-px w-full bg-[#F5D0E0]" />
              <div className="flex items-center justify-between text-[14.5px] font-semibold text-[#292129]">
                <span>Total Charge</span>
                <span>৳{totalCharge}</span>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="grid grid-cols-2 gap-[12px]">
              <button
                type="button"
                onClick={onClose}
                className="h-[44px] cursor-pointer rounded-[10px] border border-[#D9C7D1] bg-white text-[14px] font-semibold text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setStep("success")}
                className="h-[44px] cursor-pointer rounded-[10px] bg-[#FF0080] text-[14px] font-semibold text-white transition-colors hover:bg-[#E00070]"
              >
                Book Now
              </button>
            </div>
          </div>
        ) : (
          /* Step 2: Courier Booked Confirmation (Figma 367:180207) */
          <div className="flex flex-col items-center gap-[20px] py-2 text-center">
            <div className="flex size-[64px] items-center justify-center rounded-full bg-[#22C55E] text-white shadow-sm">
              <Check className="size-8 stroke-[2.75]" />
            </div>

            <div>
              <h2 className="text-[22px] font-semibold leading-normal text-[#292129]">
                Courier Booked!
              </h2>
              <p className="mt-1 text-[13.5px] text-[#6B616B]">
                {courier.name} will pick up the parcel today by 6 PM
              </p>
            </div>

            <div className="flex w-full flex-col gap-[12px] rounded-[12px] bg-[#FFF0F6] p-[18px] text-[13.5px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#6B616B]">Tracking ID</span>
                <span className="font-semibold text-[#292129]">
                  {trackingId}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#6B616B]">Consignment No.</span>
                <span className="font-semibold text-[#292129]">
                  {consignmentNo}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#6B616B]">Courier</span>
                <span className="font-semibold text-[#292129]">
                  {courier.name}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#6B616B]">COD Amount</span>
                <span className="font-semibold text-[#292129]">
                  ৳{codAmount.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="grid w-full grid-cols-2 gap-[12px]">
              <button
                type="button"
                onClick={() => window.print()}
                className="h-[44px] cursor-pointer rounded-[10px] bg-[#FF0080] text-[14px] font-semibold text-white transition-colors hover:bg-[#E00070]"
              >
                Print Label
              </button>
              <button
                type="button"
                onClick={onClose}
                className="h-[44px] cursor-pointer rounded-[10px] border border-[#D9C7D1] bg-white text-[14px] font-semibold text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
