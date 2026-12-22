"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Package, Search, Truck } from "lucide-react";

interface OrderResult {
  orderId: string;
  customerName: string;
  phone: string;
  courier: string;
  totalPayable: number;
  currentStep: number;
}

const TIMELINE_STEPS = [
  { label: "Order Confirmed", time: "Day 1 · 10:15 AM" },
  { label: "Packed & Quality Checked", time: "Day 1 · 02:30 PM" },
  { label: "Picked Up by Courier", time: "Day 1 · 05:45 PM" },
  { label: "Out for Delivery", time: "Estimated 1–2 Days" },
];

export default function TrackOrderView() {
  const [orderIdInput, setOrderIdInput] = useState("GMK-009715");
  const [phoneInput, setPhoneInput] = useState("");
  const [result, setResult] = useState<OrderResult | null>({
    orderId: "GMK-009715",
    customerName: "Valued BBQ K Shop Customer",
    phone: "01723-914141",
    courier: "Pathao Express",
    totalPayable: 845,
    currentStep: 2,
  });

  const handleTrack = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedId = orderIdInput.trim().toUpperCase() || "GMK-009715";
    let savedOrder: OrderResult | null = null;

    if (typeof window !== "undefined") {
      try {
        const raw = window.sessionStorage.getItem("bbq_last_order");
        if (raw) {
          const parsed = JSON.parse(raw) as {
            orderId?: string;
            customer?: { name?: string; phone?: string };
            totalPayable?: number;
          };
          if (parsed.orderId && parsed.orderId.toUpperCase() === cleanedId) {
            savedOrder = {
              orderId: parsed.orderId,
              customerName: parsed.customer?.name || "BBQ K Shop Customer",
              phone: phoneInput.trim() || parsed.customer?.phone || "01723-914141",
              courier: "Pathao Express",
              totalPayable: parsed.totalPayable || 845,
              currentStep: 1,
            };
          }
        }
      } catch {
        // Ignore storage read issues
      }
    }

    setResult(
      savedOrder ?? {
        orderId: cleanedId,
        customerName: "BBQ K Shop Customer",
        phone: phoneInput.trim() || "01723-914141",
        courier: "Pathao Express",
        totalPayable: 845,
        currentStep: 2,
      },
    );
  };

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      {/* Lookup Form Card */}
      <form
        onSubmit={handleTrack}
        className="grid grid-cols-1 gap-4 rounded-[16px] border border-[#E7DEE3] bg-white p-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end sm:p-6"
      >
        <div className="flex flex-col gap-2">
          <label
            htmlFor="track-order-id"
            className="text-[13px] font-medium text-[#292129]"
          >
            Order ID
          </label>
          <input
            id="track-order-id"
            name="orderId"
            type="text"
            value={orderIdInput}
            onChange={(e) => setOrderIdInput(e.target.value)}
            placeholder="e.g. GMK-009715"
            required
            className="h-[46px] rounded-[10px] border border-[#E7DEE3] bg-white px-4 text-[14px] text-[#292129] outline-none transition-colors focus:border-[#FF0080]"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="track-order-phone"
            className="text-[13px] font-medium text-[#292129]"
          >
            Phone Number (Optional)
          </label>
          <input
            id="track-order-phone"
            name="phone"
            type="tel"
            value={phoneInput}
            onChange={(e) => setPhoneInput(e.target.value)}
            placeholder="01XXXXXXXXX"
            className="h-[46px] rounded-[10px] border border-[#E7DEE3] bg-white px-4 text-[14px] text-[#292129] outline-none transition-colors focus:border-[#FF0080]"
          />
        </div>

        <button
          type="submit"
          className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[10px] bg-[#FF0080] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#E00874]"
        >
          <Search className="size-4" />
          <span>Track Order</span>
        </button>
      </form>

      {/* Order Timeline Card */}
      {result && (
        <section className="flex flex-col gap-6 rounded-[16px] border border-[#E7DEE3] bg-white p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7DEE3] pb-4">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-[12px] bg-[#FFE6F2] text-[#FF0080]">
                <Package className="size-5" />
              </span>
              <div>
                <p className="text-[12.5px] text-[#52454D]">Order Reference</p>
                <h2 className="text-[18px] font-semibold text-[#292129]">
                  #{result.orderId}
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[13px]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE6F2] px-3 py-1 font-medium text-[#FF0080]">
                <Truck className="size-3.5" />
                <span>{result.courier}</span>
              </span>
              <span className="rounded-full bg-[#E8F8EE] px-3 py-1 font-medium text-[#16A34A]">
                COD · ৳{result.totalPayable}
              </span>
            </div>
          </div>

          {/* 4-Step Progress Bar */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            {TIMELINE_STEPS.map((step, idx) => {
              const completed = idx <= result.currentStep;
              return (
                <div
                  key={step.label}
                  className={`flex flex-col gap-2 rounded-[12px] border p-4 ${
                    completed
                      ? "border-[#FF0080]/30 bg-[#FFF5FA]"
                      : "border-[#E7DEE3] bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex size-7 items-center justify-center rounded-full text-[12.5px] font-semibold ${
                        completed
                          ? "bg-[#FF0080] text-white"
                          : "bg-[#F3ECEF] text-[#7A6B73]"
                      }`}
                    >
                      {completed ? (
                        <CheckCircle2 className="size-4" />
                      ) : (
                        idx + 1
                      )}
                    </span>
                    <span className="text-[11.5px] text-[#6B616B]">
                      {step.time}
                    </span>
                  </div>
                  <p className="text-[14px] font-semibold text-[#292129]">
                    {step.label}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
