export type UserBadgeTone =
  | "amber"
  | "blue"
  | "purple"
  | "green"
  | "orange"
  | "red";

const TONE_STYLES: Record<
  UserBadgeTone,
  { wrap: string; dot: string; text: string }
> = {
  amber: {
    wrap: "border-[#FDE3B3] bg-[#FFF8E8]",
    dot: "bg-[#F59E0B]",
    text: "text-[#B45309]",
  },
  blue: {
    wrap: "border-[#C2DDFD] bg-[#EFF6FF]",
    dot: "bg-[#2E90FA]",
    text: "text-[#1D4ED8]",
  },
  purple: {
    wrap: "border-[#DDD6FE] bg-[#F5F3FF]",
    dot: "bg-[#7C5CFF]",
    text: "text-[#6D28D9]",
  },
  green: {
    wrap: "border-[#BBF7D0] bg-[#ECFDF3]",
    dot: "bg-[#2FA84F]",
    text: "text-[#15803D]",
  },
  orange: {
    wrap: "border-[#FED7AA] bg-[#FFF7ED]",
    dot: "bg-[#F97316]",
    text: "text-[#C2410C]",
  },
  red: {
    wrap: "border-[#FECACA] bg-[#FEF2F2]",
    dot: "bg-[#F04438]",
    text: "text-[#DC2626]",
  },
};

interface UserStatusBadgeProps {
  label: string;
  tone: UserBadgeTone;
  bordered?: boolean;
}

export default function UserStatusBadge({
  label,
  tone,
  bordered = true,
}: UserStatusBadgeProps) {
  const style = TONE_STYLES[tone];
  return (
    <span
      className={`inline-flex items-center gap-[6px] whitespace-nowrap rounded-full px-[10px] py-[4px] text-[12px] font-medium leading-none ${
        bordered ? `border ${style.wrap}` : style.wrap.replace(/border-\S+/g, "")
      } ${style.text}`}
    >
      <span
        className={`size-[6px] shrink-0 rounded-full ${style.dot}`}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}
