"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Gift,
  Minus,
  Plus,
  ShieldCheck,
  Tag,
  Truck,
  X,
} from "lucide-react";

interface CartItem {
  id: string;
  name: string;
  unitPrice: number;
  displayPrice: string;
  size: string;
  quantity: number;
  image: string;
}

const INITIAL_ITEMS: CartItem[] = [
  {
    id: "1",
    name: "COSRX Salicylic Cleanser 150ml",
    unitPrice: 999,
    displayPrice: "৳999",
    size: "150ml",
    quantity: 1,
    image: "/images/order/item-thumb.png",
  },
  {
    id: "2",
    name: "KUNDAL Shampoo Cherry Blossom",
    unitPrice: 2070,
    displayPrice: "৳2,070",
    size: "500ml",
    quantity: 1,
    image: "/images/best-seller/product-1.png",
  },
];

const toBengaliDigits = (num: number): string => {
  const digits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(num).replace(/\d/g, (d) => digits[Number(d)] ?? d);
};

export default function CheckoutPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "William Bartlett",
    phone: "01847598758",
    address: "Aut quibusdam tempor",
    orderNote: "Veniam qui omnis su",
    optionalNote: "Add note",
    courier: "Pathao",
    deliveryArea: "inside" as "inside" | "outside",
  });

  const [items, setItems] = useState<CartItem[]>(INITIAL_ITEMS);
  const [couponCode, setCouponCode] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [referralStatus, setReferralStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleApplyReferral = () => {
    const cleaned = referralCode.trim().toUpperCase();
    if (!cleaned) {
      setReferralStatus({
        type: "error",
        message: "Please enter a referral code.",
      });
      return;
    }
    if (cleaned === "MYOWN01") {
      setReferralStatus({
        type: "error",
        message: "You cannot apply your own referral code.",
      });
      return;
    }
    if (cleaned.length < 5) {
      setReferralStatus({
        type: "error",
        message: "Invalid referral code format.",
      });
      return;
    }
    setReferralCode(cleaned);
    const totalReferralPts = items.reduce((sum, item) => sum + item.quantity * 25, 0);
    setReferralStatus({
      type: "success",
      message: `Code ${cleaned} applied! Referrer earns ${totalReferralPts} pts after delivery.`,
    });
  };

  const productPrice = 900;
  const discount = 50 + (couponApplied ? 50 : 0);
  const winterMegaSaleDiscount = 85;
  const subtotal = Math.max(0, productPrice - discount - winterMegaSaleDiscount);
  const deliveryCharge = formData.deliveryArea === "inside" ? 80 : 150;
  const totalPayable = subtotal + deliveryCharge;
  const totalSavings = discount + winterMegaSaleDiscount;

  const updateField = <K extends keyof typeof formData>(
    key: K,
    value: (typeof formData)[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleQuantityChange = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const handleRemoveItem = (id: string) => {
    setItems((prev) => (prev.length > 1 ? prev.filter((i) => i.id !== id) : prev));
  };

  const handlePlaceOrder = () => {
    if (typeof window !== "undefined") {
      try {
        sessionStorage.setItem(
          "bbq_last_order",
          JSON.stringify({
            orderId: "GMK-009715",
            customer: {
              name: formData.name,
              address: formData.address,
              phone: formData.phone,
            },
            items: items.map((item) => ({
              id: item.id,
              name: item.name,
              size: item.size,
              quantity: item.quantity,
              price: item.unitPrice * item.quantity,
              image: item.image,
            })),
            productPrice,
            discount,
            winterMegaSaleDiscount,
            deliveryCharge,
            totalPayable,
          }),
        );
      } catch {
        // Ignore storage errors
      }
    }
    router.push("/order-confirmation");
  };

  return (
    <div className="w-full bg-[#FDF8FB] text-[#333333]">
      <div className="mx-auto max-w-[1440px] px-4 pt-5 pb-12 sm:px-6 lg:px-16 lg:pt-[36px] lg:pb-[80px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col items-start gap-[24px] lg:flex-row">
          {/* Left Column: Delivery Details Card */}
          <section className="flex w-full flex-1 flex-col gap-[18px] rounded-[12px] border border-[#E7DEE3] bg-white p-5 sm:p-[28px] lg:max-w-[762px]">
            <h2 className="text-[20px] font-semibold leading-[1.2] text-[#1F1F1F]">
              Delivery Details
            </h2>

            {/* Row 1: Name & Phone */}
            <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
              <div className="flex flex-col gap-[8px]">
                <label className="text-[13px] font-normal leading-none text-[#333333]">
                  Name{" "}
                  <span className="font-[family-name:var(--font-bengali)]">
                    (আপনার নাম)
                  </span>{" "}
                  <span className="text-[#E53935]">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="Enter your name"
                  className="h-[46px] w-full rounded-[8px] border border-[#E7DEE3] bg-white px-[16px] text-[14px] text-[#222222] outline-none transition-colors focus:border-[#FF0080]"
                />
              </div>

              <div className="flex flex-col gap-[8px]">
                <label className="text-[13px] font-normal leading-none text-[#333333]">
                  Phone Number{" "}
                  <span className="font-[family-name:var(--font-bengali)]">
                    (মোবাইল নাম্বার)
                  </span>{" "}
                  <span className="text-[#E53935]">*</span>
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="h-[46px] w-full rounded-[8px] border border-[#E7DEE3] bg-white px-[16px] text-[14px] text-[#222222] outline-none transition-colors focus:border-[#FF0080]"
                />
              </div>
            </div>

            {/* Row 2: Delivery Address & Order Note */}
            <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
              <div className="flex flex-col gap-[8px]">
                <label className="text-[13px] font-normal leading-none text-[#333333]">
                  Delivery Address{" "}
                  <span className="font-[family-name:var(--font-bengali)]">
                    (আপনার ঠিকানা)
                  </span>{" "}
                  <span className="text-[#E53935]">*</span>
                </label>
                <textarea
                  value={formData.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  placeholder="House, road, area..."
                  className="h-[94px] w-full resize-none rounded-[8px] border border-[#E7DEE3] bg-white px-[16px] py-[13px] text-[14px] text-[#222222] outline-none transition-colors focus:border-[#FF0080]"
                />
              </div>

              <div className="flex flex-col gap-[8px]">
                <label className="text-[13px] font-normal leading-none text-[#333333]">
                  Note{" "}
                  <span className="font-[family-name:var(--font-bengali)]">
                    (অর্ডার নোট)
                  </span>{" "}
                  (optional)
                </label>
                <textarea
                  value={formData.orderNote}
                  onChange={(e) => updateField("orderNote", e.target.value)}
                  placeholder="Any special instruction..."
                  className="h-[94px] w-full resize-none rounded-[8px] border border-[#E7DEE3] bg-white px-[16px] py-[13px] text-[14px] text-[#222222] outline-none transition-colors focus:border-[#FF0080]"
                />
              </div>
            </div>

            {/* Row 3: Note (Optional) Select — Desktop */}
            <div className="hidden flex-col gap-[8px] md:flex">
              <label className="text-[13px] font-normal leading-none text-[#333333]">
                Note (Optional)
              </label>
              <div className="relative">
                <select
                  value={formData.optionalNote}
                  onChange={(e) => updateField("optionalNote", e.target.value)}
                  className="h-[46px] w-full appearance-none rounded-[8px] border border-[#E7DEE3] bg-white px-[16px] pr-[40px] text-[14px] text-[#222222] outline-none transition-colors focus:border-[#FF0080]"
                >
                  <option value="Add note">Add note</option>
                  <option value="Call before delivery">
                    Call before delivery
                  </option>
                  <option value="Leave at reception">Leave at reception</option>
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-[14px] h-[18px] w-[18px] -translate-y-1/2 text-[#333333]" />
              </div>
            </div>

            {/* Row 4: Courier Select */}
            <div className="flex flex-col gap-[8px]">
              <label className="text-[13px] font-normal leading-none text-[#333333]">
                Courier
              </label>
              <div className="relative">
                <select
                  value={formData.courier}
                  onChange={(e) => updateField("courier", e.target.value)}
                  className="h-[46px] w-full appearance-none rounded-[8px] border border-[#E7DEE3] bg-white px-[16px] pr-[40px] text-[14px] text-[#222222] outline-none transition-colors focus:border-[#FF0080]"
                >
                  <option value="Pathao">Pathao</option>
                  <option value="Steadfast">Steadfast</option>
                  <option value="RedX">RedX</option>
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-[14px] h-[18px] w-[18px] -translate-y-1/2 text-[#333333]" />
              </div>
            </div>

            {/* Row 5: Delivery Charge */}
            <div className="flex flex-col gap-[12px] pt-[2px]">
              <div className="flex items-center gap-[8px] text-[13.5px] font-semibold text-[#222222]">
                <Truck
                  className="h-[16px] w-[16px] text-[#FF0080]"
                  strokeWidth={2.2}
                />
                <span>
                  Delivery Charge{" "}
                  <span className="font-[family-name:var(--font-bengali)]">
                    (ডেলিভারি চার্জ)
                  </span>
                </span>
              </div>

              <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2">
                <button
                  type="button"
                  onClick={() => updateField("deliveryArea", "inside")}
                  className={`flex h-[52px] w-full cursor-pointer items-center justify-between rounded-[8px] border px-[16px] transition-colors ${
                    formData.deliveryArea === "inside"
                      ? "border-[#FF0080] bg-[#FFF5FA]"
                      : "border-[#E7DEE3] bg-white"
                  }`}
                >
                  <div className="flex items-center gap-[10px]">
                    <span
                      className={`flex h-[18px] w-[18px] items-center justify-center rounded-full border-[1.5px] ${
                        formData.deliveryArea === "inside"
                          ? "border-[#FF0080]"
                          : "border-[#999999]"
                      }`}
                    >
                      {formData.deliveryArea === "inside" && (
                        <span className="h-[10px] w-[10px] rounded-full bg-[#FF0080]" />
                      )}
                    </span>
                    <span className="text-[14px] font-normal text-[#222222]">
                      Inside Dhaka
                    </span>
                  </div>
                  <span className="text-[14px] font-semibold text-[#222222]">
                    ৳ 80
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => updateField("deliveryArea", "outside")}
                  className={`flex h-[52px] w-full cursor-pointer items-center justify-between rounded-[8px] border px-[16px] transition-colors ${
                    formData.deliveryArea === "outside"
                      ? "border-[#FF0080] bg-[#FFF5FA]"
                      : "border-[#E7DEE3] bg-white"
                  }`}
                >
                  <div className="flex items-center gap-[10px]">
                    <span
                      className={`flex h-[18px] w-[18px] items-center justify-center rounded-full border-[1.5px] ${
                        formData.deliveryArea === "outside"
                          ? "border-[#FF0080]"
                          : "border-[#999999]"
                      }`}
                    >
                      {formData.deliveryArea === "outside" && (
                        <span className="h-[10px] w-[10px] rounded-full bg-[#FF0080]" />
                      )}
                    </span>
                    <span className="text-[14px] font-normal text-[#222222]">
                      Outside Dhaka
                    </span>
                  </div>
                  <span className="text-[14px] font-semibold text-[#222222]">
                    ৳ 150
                  </span>
                </button>
              </div>
            </div>

            {/* Row 6: Order Button (340px × 53px desktop, full width mobile) */}
            <div className="flex justify-center pt-[4px]">
              <button
                type="button"
                onClick={handlePlaceOrder}
                className="h-[53px] w-full cursor-pointer rounded-[8px] bg-[#FF0080] px-[16px] py-[15px] font-[family-name:var(--font-bengali)] text-[15px] font-semibold text-white transition-colors hover:bg-[#E60073] md:w-[340px] md:px-[54px]"
              >
                অর্ডার করুন (৳{toBengaliDigits(totalPayable)})
              </button>
            </div>
          </section>

          {/* Right Column: Order Summary Card */}
          <aside className="flex w-full shrink-0 flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-5 sm:p-[24px] lg:w-[494px]">
            {/* Header */}
            <div className="flex flex-col gap-[3px]">
              <h2 className="text-[20px] font-semibold leading-[1.2] text-[#1F1F1F]">
                Order Summary
              </h2>
              <span className="text-[12.5px] font-normal text-[#8C8C8C]">
                {items.length} item
              </span>
            </div>

            {/* Product List Box */}
            <div className="divide-y divide-[#F0E9ED] rounded-[10px] border border-[#E7DEE3] px-[16px]">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-[12px] py-[14px]"
                >
                  <div className="flex min-w-0 items-center gap-[12px]">
                    <div className="flex h-[48px] w-[42px] shrink-0 items-center justify-center overflow-hidden rounded-[6px] bg-white">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-[13.5px] font-normal leading-[1.35] text-[#222222]">
                        {item.name}
                      </p>
                      <p className="mt-[2px] text-[12px] text-[#8C8C8C]">
                        {item.displayPrice} · {item.size}
                      </p>
                    </div>
                  </div>

                  {/* Quantity Stepper, Line Total & Remove */}
                  <div className="flex shrink-0 items-center gap-[8px] sm:gap-[10px]">
                    <button
                      type="button"
                      onClick={() => handleQuantityChange(item.id, -1)}
                      aria-label="Decrease quantity"
                      className="flex h-[24px] w-[24px] cursor-pointer items-center justify-center rounded-[8px] border border-[#9E8C99] bg-white text-[#333333] transition-colors hover:border-[#FF0080] sm:h-[26px] sm:w-[26px] sm:rounded-[6px] sm:border-[#D4CAD0]"
                    >
                      <Minus className="h-[12px] w-[12px]" />
                    </button>

                    <span className="w-[16px] text-center text-[13px] font-medium text-[#292129]">
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleQuantityChange(item.id, 1)}
                      aria-label="Increase quantity"
                      className="flex h-[24px] w-[24px] cursor-pointer items-center justify-center rounded-[8px] border border-[#9E8C99] bg-white text-[#333333] transition-colors hover:border-[#FF0080] sm:h-[26px] sm:w-[26px] sm:rounded-[6px] sm:border-[#D4CAD0]"
                    >
                      <Plus className="h-[12px] w-[12px]" />
                    </button>

                    <span className="min-w-[44px] text-right text-[13.5px] font-medium text-[#292129]">
                      ৳{item.unitPrice * item.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleRemoveItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#9E8C99] transition-colors hover:text-[#FF0080]"
                    >
                      <X className="h-[14px] w-[14px]" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Price Breakdown */}
            <div className="flex flex-col gap-[10px] pt-[2px] text-[13.5px]">
              <div className="flex items-center justify-between">
                <span className="text-[#333333]">Product Price</span>
                <span className="font-medium text-[#222222]">
                  ৳ {productPrice}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#333333]">Discount</span>
                <span className="font-medium text-[#16A34A]">
                  - ৳ {discount}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#333333]">Winter Mega Sale discount</span>
                <span className="font-medium text-[#16A34A]">
                  - ৳ {winterMegaSaleDiscount}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#333333]">Subtotal</span>
                <span className="font-semibold text-[#222222]">
                  ৳ {subtotal}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#333333]">Delivery Charge</span>
                <span className="font-medium text-[#222222]">
                  ৳ {deliveryCharge}
                </span>
              </div>
            </div>

            {/* Coupon Code */}
            <div className="flex flex-col gap-[8px] pt-[2px]">
              <label className="flex items-center gap-[6px] text-[13px] font-medium text-[#222222]">
                <Tag className="h-[14px] w-[14px] text-[#FF0080]" />
                <span>Have a coupon code?</span>
              </label>
              <div className="flex items-center gap-[10px]">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Enter code"
                  className="h-[42px] flex-1 rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13px] text-[#222222] placeholder:text-[#A3A3A3] outline-none transition-colors focus:border-[#FF0080]"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (couponCode.trim()) setCouponApplied(true);
                  }}
                  className="h-[42px] cursor-pointer rounded-[8px] bg-[#F2E5EB] px-[18px] text-[13.5px] font-medium text-[#6B616B] transition-colors hover:bg-[#EAD7E0]"
                >
                  Apply
                </button>
              </div>
            </div>

            {/* Referral Code */}
            <div className="flex flex-col gap-[8px]">
              <label className="flex items-center gap-[6px] text-[13px] font-medium text-[#222222]">
                <Gift className="h-[14px] w-[14px] text-[#FF0080]" />
                <span>Have a referral code?</span>
              </label>
              <div className="flex items-center gap-[10px]">
                <input
                  type="text"
                  value={referralCode}
                  onChange={(e) => {
                    setReferralCode(e.target.value);
                    if (referralStatus) setReferralStatus(null);
                  }}
                  placeholder="e.g. BBQGLOW25"
                  className="h-[42px] flex-1 rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13px] uppercase text-[#222222] placeholder:normal-case placeholder:text-[#A3A3A3] outline-none transition-colors focus:border-[#FF0080]"
                />
                <button
                  type="button"
                  onClick={handleApplyReferral}
                  className="h-[42px] cursor-pointer rounded-[8px] bg-[#F2E5EB] px-[18px] text-[13.5px] font-medium text-[#6B616B] transition-colors hover:bg-[#FF0080] hover:text-white"
                >
                  Apply
                </button>
              </div>
              {referralStatus && (
                <p
                  className={`text-[12px] font-medium ${
                    referralStatus.type === "success"
                      ? "text-[#15803D]"
                      : "text-[#DC2626]"
                  }`}
                >
                  {referralStatus.message}
                </p>
              )}
            </div>

            <hr className="border-[#F0E9ED]" />

            {/* Total Payable */}
            <div className="flex flex-col gap-[4px]">
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-bold text-[#1F1F1F]">
                  Total Payable
                </span>
                <span className="text-[20px] font-bold leading-none text-[#FF0080]">
                  ৳ {totalPayable}
                </span>
              </div>
              <p className="text-right text-[11.5px] text-[#737373]">
                You&apos;ll earn 7 points with this order
              </p>
            </div>

            {/* Savings Pill */}
            <div>
              <span className="flex w-full items-center justify-center rounded-[8px] bg-[#E4F9EC] px-[14px] py-[10px] text-[13px] font-medium text-[#2FA84F] sm:inline-flex sm:w-auto sm:justify-start">
                You&apos;re saving ৳ {totalSavings} on this order
              </span>
            </div>

            {/* Primary Order Button (444px Fill × 53px) */}
            <button
              type="button"
              onClick={handlePlaceOrder}
              className="h-[53px] w-full cursor-pointer rounded-[8px] bg-[#FF0080] px-[16px] py-[15px] font-[family-name:var(--font-bengali)] text-[15px] font-semibold text-white transition-colors hover:bg-[#E60073]"
            >
              অর্ডার করুন (৳{toBengaliDigits(totalPayable)})
            </button>

            {/* Footer Trust Note */}
            <div className="flex items-center gap-[6px] text-[11.5px] text-[#8C8C8C]">
              <ShieldCheck className="h-[14px] w-[14px] text-[#8C8C8C]" />
              <span>Secure checkout · Fast delivery</span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}