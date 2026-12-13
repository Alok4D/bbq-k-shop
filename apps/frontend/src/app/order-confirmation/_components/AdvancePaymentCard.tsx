"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";

type PaymentMethod = "bkash" | "nagad" | "bank";

interface MethodConfig {
  label: string;
  heading: string;
  number: string;
  noticePrefix: string;
  noticeHighlight: string;
  noticeSuffix: string;
  numberLabel: string;
  steps: string[];
}

const METHOD_CONFIGS: Record<PaymentMethod, MethodConfig> = {
  bkash: {
    label: "bKash",
    heading: "BKASH MERCHANT NUMBER",
    number: "01723-914141",
    noticePrefix: "This is a merchant number — choose ",
    noticeHighlight: '"Payment"',
    noticeSuffix: ' in the bKash app, not "Send Money".',
    numberLabel: "Your bKash number",
    steps: [
      "Open the bKash app and tap Payment (not Send Money).",
      "Enter Merchant Number 01723-914141 and tap Next.",
      "Enter the Delivery Charge or Full Order Amount and confirm with your PIN.",
      "Copy the TrxID from your confirmation SMS and submit it below.",
    ],
  },
  nagad: {
    label: "Nagad",
    heading: "NAGAD MERCHANT NUMBER",
    number: "01723-914141",
    noticePrefix: "This is a merchant number — choose ",
    noticeHighlight: '"Merchant Pay"',
    noticeSuffix: ' in the Nagad app, not "Send Money".',
    numberLabel: "Your Nagad number",
    steps: [
      "Open the Nagad app and tap Merchant Pay.",
      "Enter Merchant Number 01723-914141 and verify BBQ K Shop.",
      "Enter the Delivery Charge or Full Order Amount and enter your PIN.",
      "Copy the TrxID and submit your payment details below.",
    ],
  },
  bank: {
    label: "Bank (NPSB)",
    heading: "BANK ACCOUNT (NPSB / BEFTN)",
    number: "2050 1723 9141 4100",
    noticePrefix: "Transfer via ",
    noticeHighlight: '"NPSB Instant Transfer"',
    noticeSuffix: " to BBQ K Shop — Dutch-Bangla Bank (Dhanmondi Branch).",
    numberLabel: "Your Account / Mobile number",
    steps: [
      "Open your mobile banking app and choose Fund Transfer → Other Bank (NPSB).",
      "Enter Account Number 2050 1723 9141 4100 (BBQ K Shop).",
      "Transfer the Delivery Charge or Full Order Amount.",
      "Enter the Reference / Transaction ID below and click Submit.",
    ],
  },
};

interface AdvancePaymentCardProps {
  deliveryCharge: number;
  totalAmount: number;
  orderId: string;
  onPaymentSubmitted: (amountPaid: number) => void;
}

export default function AdvancePaymentCard({
  deliveryCharge,
  totalAmount,
  orderId,
  onPaymentSubmitted,
}: AdvancePaymentCardProps) {
  const [method, setMethod] = useState<PaymentMethod>("bkash");
  const [copied, setCopied] = useState(false);
  const [howToOpen, setHowToOpen] = useState(false);
  const [payerNumber, setPayerNumber] = useState("");
  const [amountSent, setAmountSent] = useState("0");
  const [trxId, setTrxId] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState("");

  const config = METHOD_CONFIGS[method];

  const handleCopy = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(config.number.replace(/\s+/g, "")).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const numericAmount = Number(amountSent) || 0;
    if (!payerNumber.trim() || numericAmount <= 0 || !trxId.trim()) {
      setSubmittedMessage("Please enter your number, amount, and TrxID.");
      return;
    }
    onPaymentSubmitted(numericAmount);
    setSubmittedMessage(
      `Payment details submitted (${config.label}: ৳${numericAmount}, TrxID: ${trxId.trim()}).`,
    );
  };

  return (
    <div className="flex w-full flex-1 flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-5 sm:p-[26px]">
      <h2 className="text-[18px] font-semibold leading-normal text-[#292129]">
        Want to pay in advance?
      </h2>

      <p className="text-[13.5px] font-normal leading-[21px] text-[#6B616B]">
        Optional — your order is confirmed and you can still pay on delivery. To
        pay the delivery charge or the full amount now, use any of the options
        below.
      </p>

      {/* Method Tabs */}
      <div className="flex flex-wrap items-center gap-[8px]">
        {(Object.keys(METHOD_CONFIGS) as PaymentMethod[]).map((key) => {
          const active = method === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                setMethod(key);
                setSubmittedMessage("");
              }}
              className={`rounded-[8px] px-[18px] py-[9px] text-[13.5px] leading-normal transition-colors ${
                active
                  ? "bg-[#FF0080] font-semibold text-white"
                  : "border border-[#E7DEE3] bg-white font-medium text-[#292129] hover:border-[#FF0080]"
              }`}
            >
              {METHOD_CONFIGS[key].label}
            </button>
          );
        })}
      </div>

      {/* Merchant Info Box */}
      <div className="flex flex-col gap-[10px] rounded-[8px] border border-[#E7DEE3] bg-white px-[18px] py-[16px]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-[3px]">
            <span className="text-[10.5px] font-medium tracking-[1px] text-[#9E8C99]">
              {config.heading}
            </span>
            <span className="text-[17px] font-bold text-[#292129]">
              {config.number}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-[6px] rounded-[6px] border border-[#E7DEE3] bg-white px-[12px] py-[7px] text-[12.5px] font-medium text-[#292129] transition-colors hover:border-[#FF0080]"
          >
            {copied ? (
              <Check className="size-[13px] text-[#2FA84F]" />
            ) : (
              <img
                src="/images/order/copy.svg"
                alt=""
                width={13}
                height={13}
                className="size-[13px]"
              />
            )}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>

        <div className="flex items-start gap-[8px] rounded-[6px] bg-[#FDEFF6] px-[12px] py-[10px]">
          <img
            src="/images/order/info.svg"
            alt=""
            width={14}
            height={14}
            className="mt-[2px] size-[14px] shrink-0"
          />
          <p className="text-[12.5px] font-normal leading-[18px] text-[#333333]">
            {config.noticePrefix}
            <span className="font-semibold">{config.noticeHighlight}</span>
            {config.noticeSuffix}
          </p>
        </div>
      </div>

      {/* Quick Amount Chips */}
      <div className="flex flex-wrap items-center gap-[8px]">
        <button
          type="button"
          onClick={() => setAmountSent(String(deliveryCharge))}
          className="rounded-full border border-[#E7DEE3] bg-white px-[14px] py-[7px] text-[13px] text-[#333333] transition-colors hover:border-[#FF0080]"
        >
          Delivery charge:{" "}
          <span className="font-semibold">৳{deliveryCharge}</span>
        </button>
        <button
          type="button"
          onClick={() => setAmountSent(String(totalAmount))}
          className="rounded-full border border-[#E7DEE3] bg-white px-[14px] py-[7px] text-[13px] text-[#333333] transition-colors hover:border-[#FF0080]"
        >
          Full order amount:{" "}
          <span className="font-semibold">৳{totalAmount}</span>
        </button>
      </div>

      {/* Collapsible How to Pay */}
      <div>
        <button
          type="button"
          onClick={() => setHowToOpen((prev) => !prev)}
          aria-expanded={howToOpen}
          className="inline-flex items-center gap-[6px] text-[13.5px] font-medium text-[#6B616B] transition-colors hover:text-[#292129]"
        >
          <span>How to pay, step by step</span>
          <img
            src="/images/order/chevron-down.svg"
            alt=""
            width={14}
            height={14}
            className={`size-[14px] transition-transform duration-200 ${
              howToOpen ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>

        {howToOpen && (
          <ol className="mt-2.5 list-decimal space-y-1.5 rounded-[8px] bg-[#FDF8FB] px-7 py-3 text-[13px] text-[#6B616B]">
            {config.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        )}
      </div>

      <hr className="border-[#E7DEE3]" />

      {/* Submit Payment Details Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-[14px]">
        <h3 className="text-[15px] font-semibold text-[#292129]">
          Already paid by {config.label}? Submit your details
        </h3>

        <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
          <div className="flex flex-col gap-[7px]">
            <label className="text-[12.5px] font-normal text-[#333333]">
              {config.numberLabel}
            </label>
            <input
              type="tel"
              value={payerNumber}
              onChange={(e) => setPayerNumber(e.target.value)}
              placeholder="01XXXXXXXXX"
              className="h-[42px] w-full rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] outline-none transition-colors focus:border-[#FF0080]"
            />
            <span className="text-[11.5px] text-[#9E8C99]">
              The number you paid from.
            </span>
          </div>

          <div className="flex flex-col gap-[7px]">
            <label className="text-[12.5px] font-normal text-[#333333]">
              Amount sent (৳)
            </label>
            <input
              type="number"
              min={0}
              value={amountSent}
              onChange={(e) => setAmountSent(e.target.value)}
              placeholder="0"
              className="h-[42px] w-full rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] outline-none transition-colors focus:border-[#FF0080]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-[7px]">
          <label className="text-[12.5px] font-normal text-[#333333]">
            Transaction ID (TrxID)
          </label>
          <input
            type="text"
            value={trxId}
            onChange={(e) => setTrxId(e.target.value)}
            placeholder="E.G.  9F7A2B1C4D"
            className="h-[42px] w-full rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] outline-none transition-colors focus:border-[#FF0080]"
          />
        </div>

        {submittedMessage && (
          <p className="rounded-[8px] bg-[#E4F9EC] px-3 py-2 text-[12.5px] font-medium text-[#2FA84F]">
            {submittedMessage}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-[12px] pt-[2px]">
          <button
            type="submit"
            className="rounded-[8px] bg-[#FF0080] px-[22px] py-[12px] text-[14px] font-semibold text-white shadow-[0_6px_8px_rgba(255,0,128,0.3)] transition-colors hover:bg-[#E60073]"
          >
            Submit payment details
          </button>

          <a
            href={`https://wa.me/8801723914141?text=${encodeURIComponent(
              `Order ${orderId} - ${config.label} Payment: ৳${amountSent}, TrxID: ${trxId || "N/A"}`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[8px] rounded-[8px] border-[1.5px] border-[#2FA84F] bg-white px-[18px] py-[10.5px] text-[14px] font-semibold text-[#2FA84F] transition-colors hover:bg-[#2FA84F]/5"
          >
            <img
              src="/images/order/whatsapp.svg"
              alt=""
              width={16}
              height={16}
              className="size-[16px]"
            />
            <span>Send on WhatsApp</span>
          </a>
        </div>
      </form>
    </div>
  );
}
