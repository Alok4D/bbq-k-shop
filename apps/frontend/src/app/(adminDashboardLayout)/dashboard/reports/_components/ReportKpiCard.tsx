import {
  CheckCircle2,
  CreditCard,
  Package,
  RefreshCw,
  ShoppingCart,
  Tag,
  TrendingUp,
  Truck,
  Users,
  Wallet,
} from "lucide-react";
import type { StatusStripItem } from "./reportsData";

export type ReportKpiIcon =
  | "trend"
  | "delivered"
  | "cart"
  | "tag"
  | "wallet"
  | "money"
  | "users"
  | "repeat"
  | "truck"
  | "card";

export function ReportKpiGrid({
  items,
}: {
  items: {
    label: string;
    value: string;
    sub: string;
    icon: ReportKpiIcon;
    bg: string;
    color: string;
  }[];
}) {
  const renderIcon = (icon: ReportKpiIcon, color: string) => {
    const cls = "size-4";
    const style = { color };
    switch (icon) {
      case "trend":
        return <TrendingUp className={cls} style={style} />;
      case "delivered":
        return <CheckCircle2 className={cls} style={style} />;
      case "cart":
        return <ShoppingCart className={cls} style={style} />;
      case "tag":
        return <Tag className={cls} style={style} />;
      case "wallet":
        return <Wallet className={cls} style={style} />;
      case "money":
        return <Package className={cls} style={style} />;
      case "users":
        return <Users className={cls} style={style} />;
      case "repeat":
        return <RefreshCw className={cls} style={style} />;
      case "truck":
        return <Truck className={cls} style={style} />;
      case "card":
        return <CreditCard className={cls} style={style} />;
    }
  };

  return (
    <section className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col gap-[8px] rounded-[12px] border border-[#E7DEE3] bg-white p-[18px]"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#9E8C99]">
              {item.label}
            </p>
            <span
              className="flex size-[30px] shrink-0 items-center justify-center rounded-[8px]"
              style={{ backgroundColor: item.bg }}
            >
              {renderIcon(item.icon, item.color)}
            </span>
          </div>
          <p className="text-[22px] font-semibold leading-tight text-[#292129]">
            {item.value}
          </p>
          <p className="text-[12px] text-[#9E8C99]">{item.sub}</p>
        </div>
      ))}
    </section>
  );
}

export function StatusMetricStrip({ items }: { items: StatusStripItem[] }) {
  return (
    <section className="grid grid-cols-2 gap-[12px] sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col gap-[6px] rounded-[12px] border border-[#E7DEE3] bg-white p-[14px]"
        >
          <div className="flex items-center justify-between gap-1 text-[11.5px]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#6B616B]">
              <span
                className="size-[7px] shrink-0 rounded-full"
                style={{ backgroundColor: item.dotColor }}
              />
              {item.label}
            </span>
            {item.share && (
              <span className="font-semibold text-[#292129]">{item.share}</span>
            )}
          </div>
          <p className="text-[20px] font-semibold leading-tight text-[#292129]">
            {item.value}
          </p>
          <p className="text-[11px] text-[#9E8C99]">{item.sub}</p>
          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[10.5px]">
            <span
              className={`rounded-full px-1.5 py-0.5 font-semibold ${
                item.positive
                  ? "bg-[#ECFDF3] text-[#15803D]"
                  : "bg-[#FEF2F2] text-[#F04438]"
              }`}
            >
              {item.delta}
            </span>
            <span className="truncate text-[#9E8C99]">{item.vs}</span>
          </div>
        </div>
      ))}
    </section>
  );
}
