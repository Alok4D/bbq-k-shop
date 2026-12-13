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
    <section className="relative px-5 pt-8 pb-[6px] sm:px-6 sm:pt-[40px] lg:px-16">
      <div className="relative mx-auto flex max-w-[1280px] flex-col items-center justify-center gap-[10px] text-center">
        {/* Exact Figma Check Circle Illustration (196x196) */}
        <div className="relative size-[196px] shrink-0">
          <img
            src="/images/order/glow.svg"
            alt=""
            width={196}
            height={196}
            className="absolute inset-0 size-[196px]"
          />
          <img
            src="/images/order/ring-2.svg"
            alt=""
            width={142}
            height={142}
            className="absolute left-[27px] top-[27px] size-[142px]"
          />
          <img
            src="/images/order/ring-1.svg"
            alt=""
            width={108}
            height={108}
            className="absolute left-[44px] top-[44px] size-[108px]"
          />

          {/* Main Pink Check Circle (84x84, Drop shadow X:0 Y:10 Blur:24 #FF0080 35%) */}
          <div className="absolute left-[56px] top-[56px] flex size-[84px] items-center justify-center rounded-[999px] bg-[#FF0080] shadow-[0_10px_24px_rgba(255,0,128,0.35)]">
            <img
              src="/images/order/check.svg"
              alt=""
              width={40}
              height={40}
              className="size-[40px]"
            />
          </div>

          {/* Exact Figma Decorative Dots & Sparkles */}
          <img
            src="/images/order/dot-green.svg"
            alt=""
            width={20}
            height={20}
            className="absolute left-[120px] top-[54px] size-[20px]"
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
            src="/images/order/dot-1.svg"
            alt=""
            width={7}
            height={7}
            className="absolute left-[154px] top-[54px] size-[7px]"
          />
          <img
            src="/images/order/dot-2.svg"
            alt=""
            width={6}
            height={6}
            className="absolute left-[40px] top-[120px] size-[6px]"
          />
          <img
            src="/images/order/dot-3.svg"
            alt=""
            width={5}
            height={5}
            className="absolute left-[144px] top-[140px] size-[5px]"
          />
          <img
            src="/images/order/sparkle-3.svg"
            alt=""
            width={10}
            height={10}
            className="absolute left-[156px] top-[70px] size-[10px]"
          />
          <img
            src="/images/order/dot-4.svg"
            alt=""
            width={5}
            height={5}
            className="absolute left-[30px] top-[86px] size-[5px]"
          />
        </div>

        {/* Heading & Order ID + Invoice Button */}
        <div className="flex w-full flex-col items-center gap-[24px] sm:gap-[32px]">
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
