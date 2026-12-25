const TRUST_ITEMS = [
  {
    title: "100% Authentic",
    subtitle: "Genuine products",
  },
  {
    title: "Secure Payment",
    subtitle: "Cash on delivery",
  },
  {
    title: "Help Center",
    subtitle: "01723-914141",
  },
] as const;

export default function ProductTrustBadges() {
  return (
    <div className="mt-6 grid grid-cols-3 gap-[8px] min-[390px]:gap-[12px] sm:mt-8 sm:gap-5">
      {TRUST_ITEMS.map((item) => (
        <div
          key={item.title}
          className="flex flex-col items-center rounded-[8px] bg-[#FF0080]/10 px-[6px] py-[8px] text-center min-[390px]:px-[10px] sm:px-5 sm:py-4"
        >
          <div className="flex flex-col items-center gap-[8px]">
            <div className="flex size-[30px] shrink-0 items-center justify-center rounded-[8px] bg-white sm:size-[36px]">
              <img
                src="/images/products/trust-badge-check.svg"
                alt=""
                width={20}
                height={20}
                className="block size-[20px] shrink-0"
              />
            </div>
            <div className="flex flex-col items-center gap-[4px] leading-[1.4]">
              <p className="whitespace-nowrap text-[12px] font-normal text-[#333333] sm:text-[14px]">
                {item.title}
              </p>
              <p className="whitespace-nowrap text-[10px] font-normal text-[#333333]/80 sm:text-[12px]">
                {item.subtitle}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
