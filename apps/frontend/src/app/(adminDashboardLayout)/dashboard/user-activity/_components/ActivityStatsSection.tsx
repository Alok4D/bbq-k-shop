import {
  Activity,
  CreditCard,
  LogIn,
  PackageCheck,
  ShoppingBag,
  ShoppingCart,
  Users,
} from "lucide-react";
import type { ActivityStatCard } from "./userActivityData";

interface ActivityStatsSectionProps {
  title: string;
  meta: string;
  cards: ActivityStatCard[];
}

function StatIcon({ name, color }: { name: ActivityStatCard["iconName"]; color: string }) {
  const props = { className: "size-[18px]", style: { color } };
  switch (name) {
    case "users":
      return <Users {...props} />;
    case "cart":
      return <ShoppingCart {...props} />;
    case "card":
      return <CreditCard {...props} />;
    case "bag":
      return <ShoppingBag {...props} />;
    case "activity":
      return <Activity {...props} />;
    case "package":
      return <PackageCheck {...props} />;
    case "login":
      return <LogIn {...props} />;
  }
}

export default function ActivityStatsSection({
  title,
  meta,
  cards,
}: ActivityStatsSectionProps) {
  return (
    <section className="flex flex-col gap-[16px]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[18px] font-semibold leading-normal text-[#292129]">
          {title}
        </h2>
        <p className="text-[12.5px] font-normal text-[#9E8C99]">{meta}</p>
      </div>

      <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.id}
            className="flex flex-col gap-[8px] rounded-[12px] border border-[#E7DEE3] bg-white p-[18px]"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="flex size-[36px] shrink-0 items-center justify-center rounded-[10px]"
                style={{ backgroundColor: card.iconBg }}
              >
                <StatIcon name={card.iconName} color={card.iconColor} />
              </span>

              {card.change && (
                <span
                  className={`text-[12.5px] font-semibold ${
                    card.positive ? "text-[#2FA84F]" : "text-[#F04438]"
                  }`}
                >
                  {card.change}
                </span>
              )}
            </div>

            <p className="mt-1 text-[13.5px] font-normal text-[#6B616B]">
              {card.label}
            </p>

            <div className="flex flex-wrap items-baseline gap-[8px]">
              <p className="text-[26px] font-semibold leading-tight text-[#292129]">
                {card.value}
              </p>
              <span className="text-[12px] font-normal text-[#9E8C99]">
                {card.note}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
