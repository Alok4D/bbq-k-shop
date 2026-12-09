import { CheckCircle2, CreditCard, Info } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: CheckCircle2,
    title: "100% Authentic",
    subtitle: "Genuine products",
  },
  {
    icon: CreditCard,
    title: "Secure Payment",
    subtitle: "Cash on delivery",
  },
  {
    icon: Info,
    title: "Help Center",
    subtitle: "01723-914141",
  },
] as const;

export default function ProductTrustBadges() {
  return (
    <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-5">
      {TRUST_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.title}
            className="flex items-center gap-3.5 rounded-[12px] bg-[#FDECF4] px-5 py-4"
          >
            <div className="flex size-[42px] shrink-0 items-center justify-center rounded-[10px] bg-white text-[#FF0080] shadow-xs">
              <Icon className="size-5" strokeWidth={1.8} />
            </div>
            <div className="min-w-0">
              <p className="text-[15px] font-medium leading-[1.3] text-[#333333]">
                {item.title}
              </p>
              <p className="mt-0.5 text-[13px] font-normal leading-[1.3] text-[#333333]/70">
                {item.subtitle}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
