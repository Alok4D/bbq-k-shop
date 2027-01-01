import UserPageHeader from "../../_components/UserPageHeader";

export default function UserSkinProfilePage() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <UserPageHeader
        title="Skin Profile"
        subtitle="Your skin type, concerns, and personalized K-Beauty routine."
      />

      <div className="rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]">
        <p className="text-[14px] text-[#6B616B]">
          Complete your skin profile to get tailored product recommendations.
        </p>
      </div>
    </div>
  );
}
