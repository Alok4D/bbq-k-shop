import UserPageHeader from "../../_components/UserPageHeader";

export default function UserReviewsPage() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <UserPageHeader
        title="My Reviews"
        subtitle="Manage product reviews and ratings you have shared."
      />

      <div className="rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]">
        <p className="text-[14px] text-[#6B616B]">
          You have not submitted any product reviews yet.
        </p>
      </div>
    </div>
  );
}
