import UserPageHeader from "../../_components/UserPageHeader";

export default function UserRewardsPage() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <UserPageHeader
        title="Rewards & Coupons"
        subtitle="View your loyalty points, referral bonuses, and active vouchers."
      />

      <div className="rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]">
        <p className="text-[14px] text-[#6B616B]">
          Your reward balance and available coupons will appear here.
        </p>
      </div>
    </div>
  );
}
