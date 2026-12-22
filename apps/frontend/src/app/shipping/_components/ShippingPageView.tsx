import Link from "next/link";
import { Banknote, Clock, MapPin, PackageCheck, Truck } from "lucide-react";

const DELIVERY_ZONES = [
  {
    zone: "Inside Dhaka City",
    charge: "৳ 80",
    eta: "1 – 2 Business Days",
    note: "Express doorstep delivery across Dhaka North & South via Pathao / Steadfast / RedX.",
  },
  {
    zone: "Outside Dhaka (Nationwide)",
    charge: "৳ 150",
    eta: "2 – 4 Business Days",
    note: "Reliable courier delivery to all 64 districts in Bangladesh with SMS tracking updates.",
  },
];

const SHIPPING_STEPS = [
  {
    icon: PackageCheck,
    title: "Order Verification & Safe Packing",
    desc: "Orders placed before 4:00 PM are quality-checked, bubble-wrapped, and dispatched the same day.",
  },
  {
    icon: Truck,
    title: "Trusted Courier Partners",
    desc: "Choose your preferred courier (Pathao, Steadfast, or RedX) right on the Checkout page.",
  },
  {
    icon: Banknote,
    title: "Cash on Delivery Available",
    desc: "Inspect your outer parcel seal and pay in cash upon delivery anywhere in Bangladesh.",
  },
  {
    icon: MapPin,
    title: "Self-Pickup in Dhanmondi",
    desc: "Prefer picking up in person? Visit House 52, Road 3A, Dhanmondi, Dhaka during store hours.",
  },
];

export default function ShippingPageView() {
  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      {/* Delivery Zones */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {DELIVERY_ZONES.map((item) => (
          <div
            key={item.zone}
            className="flex flex-col justify-between gap-4 rounded-[16px] border border-[#FF0080]/20 bg-white p-5 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE6F2] px-3 py-1 text-[12px] font-medium text-[#FF0080]">
                  <Clock className="size-3.5" />
                  <span>{item.eta}</span>
                </span>
                <h2 className="mt-3 text-[20px] font-semibold text-[#292129]">
                  {item.zone}
                </h2>
              </div>
              <span className="text-[24px] font-bold text-[#FF0080]">
                {item.charge}
              </span>
            </div>

            <p className="text-[14px] leading-[1.6] text-[#52454D]">
              {item.note}
            </p>
          </div>
        ))}
      </section>

      {/* Shipping Process Grid */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SHIPPING_STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.title}
              className="flex flex-col gap-3 rounded-[16px] border border-[#E7DEE3] bg-white p-5"
            >
              <span className="flex size-[42px] items-center justify-center rounded-[10px] bg-[#FFE6F2] text-[#FF0080]">
                <Icon className="size-5" strokeWidth={1.9} />
              </span>
              <h3 className="text-[16px] font-semibold text-[#292129]">
                {step.title}
              </h3>
              <p className="text-[13.5px] leading-[1.6] text-[#52454D]">
                {step.desc}
              </p>
            </div>
          );
        })}
      </section>

      {/* Track Order Banner */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-[16px] border border-[#E7DEE3] bg-[#FFF5FA] p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <h3 className="text-[17px] font-semibold text-[#292129]">
            Already placed an order?
          </h3>
          <p className="mt-1 text-[13.5px] text-[#52454D]">
            Check your live courier dispatch and delivery status anytime.
          </p>
        </div>
        <Link
          href="/track-order"
          className="inline-flex h-[42px] shrink-0 items-center justify-center rounded-full bg-[#FF0080] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#E00874]"
        >
          Track Your Order
        </Link>
      </section>
    </div>
  );
}
