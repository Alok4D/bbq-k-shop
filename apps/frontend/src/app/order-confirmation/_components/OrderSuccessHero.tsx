"use client";

interface OrderSuccessHeroProps {
  orderId: string;
  onDownloadInvoice: () => void;
}

export default function OrderSuccessHero({
  orderId,
  onDownloadInvoice,
}: OrderSuccessHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#FDF8FB] px-4 pt-8 pb-2 sm:px-6 sm:pt-[40px] sm:pb-[6px] lg:px-16">
      {/* Subtle Ambient Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[130px] -top-[70px] size-[300px] rounded-full bg-[#FF0080]/8 blur-[60px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-60px] top-[30px] size-[240px] rounded-full bg-[#FF0080]/8 blur-[50px]"
      />

      <div className="relative mx-auto flex max-w-[1280px] flex-col items-center justify-center gap-[10px] text-center">
        {/* Concentric Check Illustration (196x196) */}
        <div className="relative flex size-[196px] items-center justify-center">
          {/* Outer Glow */}
          <div className="absolute inset-0 rounded-full bg-[#FF0080]/8" />
          {/* Ring 2 (142px) */}
          <div className="absolute size-[142px] rounded-full border border-[#FF0080]/15 bg-[#FF0080]/6" />
          {/* Inner Ring (108px) */}
          <div className="absolute size-[108px] rounded-full border border-[#FF0080]/25" />

          {/* Main Pink Circle (84px) */}
          <div className="relative flex size-[84px] items-center justify-center rounded-full bg-[#FF0080] shadow-[0_10px_12px_rgba(255,0,128,0.35)]">
            <img
              src="/images/order/check.svg"
              alt=""
              width={40}
              height={40}
              className="size-[40px]"
            />
          </div>

          {/* Decorative Floating Dots & Sparkles */}
          <span
            aria-hidden="true"
            className="absolute left-[120px] top-[54px] size-[18px] rounded-full border-2 border-white bg-[#1FA84F]"
          />
          <img
            src="/images/order/sparkle-1.svg"
            alt=""
            width={15}
            height={15}
            className="absolute left-[28px] top-[60px] size-[15px]"
          />
          <img
            src="/images/order/sparkle-2.svg"
            alt=""
            width={12}
            height={12}
            className="absolute left-[152px] top-[108px] size-[12px]"
          />
          <img
            src="/images/order/sparkle-3.svg"
            alt=""
            width={10}
            height={10}
            className="absolute left-[156px] top-[70px] size-[10px]"
          />
          <span
            aria-hidden="true"
            className="absolute left-[154px] top-[54px] size-[7px] rounded-full bg-[#FF0080]"
          />
          <span
            aria-hidden="true"
            className="absolute left-[40px] top-[120px] size-[6px] rounded-full bg-[#FF0080]/40"
          />
          <span
            aria-hidden="true"
            className="absolute left-[144px] top-[140px] size-[5px] rounded-full bg-[#1FA84F]"
          />
          <span
            aria-hidden="true"
            className="absolute left-[30px] top-[86px] size-[5px] rounded-full bg-[#FF0080]/50"
          />
        </div>

        {/* Heading & Order ID + Invoice Button */}
        <div className="flex flex-col items-center gap-[24px] sm:gap-[32px]">
          <div className="flex flex-col items-center gap-[10px]">
            <h1 className="text-[24px] font-semibold leading-normal text-[#292129] sm:text-[30px]">
              Order Placed Successfully!
            </h1>
            <p className="text-[14px] font-normal leading-normal text-[#6B616B] sm:text-[15px]">
              Thank you for your order. We&apos;ll start processing it right away.
            </p>
          </div>

          <div className="flex w-full max-w-[480px] flex-col items-center gap-[10px]">
            <div className="inline-flex items-center rounded-full border border-[#E7DEE3] bg-white px-[16px] py-[8px] text-[13.5px]">
              <span className="font-medium text-[#6B616B]">Order ID:&nbsp;</span>
              <span className="font-semibold text-[#292129]">{orderId}</span>
            </div>

            <button
              type="button"
              onClick={onDownloadInvoice}
              className="flex h-[48px] w-full items-center justify-center gap-[9px] rounded-[8px] bg-[#FF0080] px-[16px] py-[14px] text-[15px] font-semibold text-white shadow-[0_8px_10px_rgba(255,0,128,0.35)] transition-colors hover:bg-[#E60073] sm:w-[480px]"
            >
              <img
                src="/images/order/download.svg"
                alt=""
                width={17}
                height={17}
                className="size-[17px]"
              />
              <span>Download Invoice</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
