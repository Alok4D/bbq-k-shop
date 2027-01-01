"use client";

import { useState, type FormEvent } from "react";
import { Check, Lock, User } from "lucide-react";
import UserPageHeader from "../../_components/UserPageHeader";

export default function UserProfilePage() {
  const [name, setName] = useState("K-Beauty Member");
  const [email, setEmail] = useState("member@bbqkshop.com");
  const [phone, setPhone] = useState("01723-914141");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [toast, setToast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setToast("Personal profile updated successfully.");
    setTimeout(() => setToast(null), 2600);
  };

  const handleChangePassword = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setToast("Password updated successfully.");
    setTimeout(() => setToast(null), 2600);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <UserPageHeader
        title="Profile & Security"
        subtitle="Update your personal details, phone number, and password."
      />

      {toast && (
        <div className="flex w-full items-center gap-2 rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]">
          <Check className="size-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {error && (
        <div className="w-full rounded-[10px] border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13.5px] font-medium text-[#DC2626]">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-[20px] xl:grid-cols-2">
        {/* Personal Info */}
        <form
          onSubmit={handleSaveProfile}
          className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]"
        >
          <div className="flex items-center gap-2.5 border-b border-[#E7DEE3] pb-4">
            <span className="flex size-9 items-center justify-center rounded-[8px] bg-[#FAF4F7] text-[#FF0080]">
              <User className="size-4" />
            </span>
            <div>
              <h2 className="text-[15.5px] font-semibold text-[#292129]">
                Personal Information
              </h2>
              <p className="text-[12.5px] text-[#6B616B]">
                Used for order updates and reward notifications.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="user-name"
              className="text-[13px] font-medium text-[#292129]"
            >
              Full Name
            </label>
            <input
              id="user-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="user-email"
              className="text-[13px] font-medium text-[#292129]"
            >
              Email Address
            </label>
            <input
              id="user-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="user-phone"
              className="text-[13px] font-medium text-[#292129]"
            >
              Mobile Number
            </label>
            <input
              id="user-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex h-[42px] cursor-pointer items-center justify-center rounded-[8px] bg-[#FF0080] px-[22px] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#e00070]"
            >
              Save Profile
            </button>
          </div>
        </form>

        {/* Password & Security */}
        <form
          onSubmit={handleChangePassword}
          className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]"
        >
          <div className="flex items-center gap-2.5 border-b border-[#E7DEE3] pb-4">
            <span className="flex size-9 items-center justify-center rounded-[8px] bg-[#FAF4F7] text-[#FF0080]">
              <Lock className="size-4" />
            </span>
            <div>
              <h2 className="text-[15.5px] font-semibold text-[#292129]">
                Change Password
              </h2>
              <p className="text-[12.5px] text-[#6B616B]">
                Minimum 6 characters required.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="user-current-pass"
              className="text-[13px] font-medium text-[#292129]"
            >
              Current Password
            </label>
            <input
              id="user-current-pass"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
              placeholder="Enter current password"
              className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="user-new-pass"
              className="text-[13px] font-medium text-[#292129]"
            >
              New Password
            </label>
            <input
              id="user-new-pass"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              placeholder="Enter new password"
              className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="user-confirm-pass"
              className="text-[13px] font-medium text-[#292129]"
            >
              Confirm New Password
            </label>
            <input
              id="user-confirm-pass"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              placeholder="Re-enter new password"
              className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex h-[42px] cursor-pointer items-center justify-center rounded-[8px] bg-[#FF0080] px-[22px] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#e00070]"
            >
              Update Password
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
