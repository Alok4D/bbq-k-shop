"use client";

import { useEffect, useState } from "react";
import AdvancePaymentCard from "./AdvancePaymentCard";
import OrderSuccessHero from "./OrderSuccessHero";
import OrderSummarySidebar, {
  type OrderSummaryData,
} from "./OrderSummarySidebar";

const DEFAULT_ORDER: OrderSummaryData = {
  orderId: "GMK-009715",
  customer: {
    name: "Jayme Chang",
    address: "Aliqua Eiusmod inci",
    phone: "01587496587",
  },
  items: [
    {
      id: "1",
      name: "SKIN1004 Madagascar Centella Tone Brightening C...",
      size: "Ampoule 30ml",
      quantity: 1,
      price: 850,
      image: "/images/order/item-thumb.png",
    },
  ],
  productPrice: 900,
  discount: 50,
  winterMegaSaleDiscount: 85,
  deliveryCharge: 150,
  totalPayable: 915,
};

export default function OrderConfirmationView() {
  const [order, setOrder] = useState<OrderSummaryData>(DEFAULT_ORDER);
  const [paidAmount, setPaidAmount] = useState(0);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("bbq_last_order");
      if (!raw) return;
      const parsed = JSON.parse(raw) as OrderSummaryData;
      if (parsed?.orderId && parsed?.items?.length) {
        setOrder(parsed);
      }
    } catch {
      // Keep default order fallback
    }
  }, []);

  const handleDownloadInvoice = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="relative w-full overflow-x-clip bg-[#FDF8FB] pb-14">
      {/* Ambient Blobs (Figma nodes 447:1918 & 447:1917) */}
      <img
        src="/images/order/blob-left.svg"
        alt=""
        width={300}
        height={300}
        aria-hidden="true"
        className="pointer-events-none absolute -left-[130px] -top-[70px] size-[300px]"
      />
      <img
        src="/images/order/blob-right.svg"
        alt=""
        width={240}
        height={240}
        aria-hidden="true"
        className="pointer-events-none absolute -right-[70px] top-[30px] size-[240px]"
      />

      <OrderSuccessHero
        orderId={order.orderId}
        onDownloadInvoice={handleDownloadInvoice}
      />

      <section className="px-4 pt-8 pb-4 sm:px-6 sm:pt-[60px] sm:pb-[36px] lg:px-16">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start gap-[24px] lg:flex-row">
          <AdvancePaymentCard
            deliveryCharge={order.deliveryCharge}
            totalAmount={order.totalPayable}
            orderId={order.orderId}
            onPaymentSubmitted={(amount) =>
              setPaidAmount((prev) => Math.min(order.totalPayable, prev + amount))
            }
          />

          <OrderSummarySidebar order={order} paidAmount={paidAmount} />
        </div>
      </section>
    </div>
  );
}
