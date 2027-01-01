import UserPageHeader from "../../_components/UserPageHeader";

export default function UserWishlistPage() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <UserPageHeader
        title="Wishlist"
        subtitle="Your saved Korean skincare and beauty favorites."
      />

      <div className="rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]">
        <p className="text-[14px] text-[#6B616B]">
          Your saved wishlist items will appear here.
        </p>
      </div>
    </div>
  );
}
