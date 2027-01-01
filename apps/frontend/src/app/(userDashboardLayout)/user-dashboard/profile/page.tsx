import UserPageHeader from "../../_components/UserPageHeader";

export default function UserProfilePage() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <UserPageHeader
        title="Profile & Security"
        subtitle="Update your personal details, phone number, and password."
      />

      <div className="rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]">
        <p className="text-[14px] text-[#6B616B]">
          Account settings and security preferences will appear here.
        </p>
      </div>
    </div>
  );
}
