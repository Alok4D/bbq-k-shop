"use client";

import { useState, type FormEvent } from "react";
import { Check, Eye, EyeOff, Lock } from "lucide-react";
import AdminPageHeader from "../../../_components/AdminPageHeader";

export default function AdminPasswordPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setToast("Admin password updated successfully.");
    setTimeout(() => setToast(null), 2600);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Change Password"
        subtitle="Keep your admin account secure by using a strong password."
        showControls={false}
      />

      {toast && (
        <div className="flex max-w-[600px] items-center gap-2 rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]">
          <Check className="size-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {error && (
        <div className="max-w-[600px] rounded-[10px] border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13.5px] font-medium text-[#DC2626]">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex max-w-[600px] flex-col gap-[18px] rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]"
      >
        <div className="flex items-center gap-2.5 border-b border-[#E7DEE3] pb-4">
          <span className="flex size-9 items-center justify-center rounded-[8px] bg-[#FAF4F7] text-[#FF0080]">
            <Lock className="size-4" />
          </span>
          <div>
            <h2 className="text-[15.5px] font-semibold text-[#292129]">
              Password &amp; Security
            </h2>
            <p className="text-[12.5px] text-[#6B616B]">
              Minimum 6 characters required.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor="current-password"
            className="text-[13px] font-medium text-[#292129]"
          >
            Current Password
          </label>
          <div className="relative">
            <input
              id="current-password"
              type={showCurrent ? "text" : "password"}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
              placeholder="Enter current password"
              className="h-[42px] w-full rounded-[8px] border border-[#E7DEE3] bg-white pl-[14px] pr-[40px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowCurrent((prev) => !prev)}
              aria-label={showCurrent ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#9E8C99] hover:text-[#292129]"
            >
              {showCurrent ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor="new-password"
            className="text-[13px] font-medium text-[#292129]"
          >
            New Password
          </label>
          <div className="relative">
            <input
              id="new-password"
              type={showNew ? "text" : "password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              placeholder="Enter new password"
              className="h-[42px] w-full rounded-[8px] border border-[#E7DEE3] bg-white pl-[14px] pr-[40px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowNew((prev) => !prev)}
              aria-label={showNew ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#9E8C99] hover:text-[#292129]"
            >
              {showNew ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor="confirm-password"
            className="text-[13px] font-medium text-[#292129]"
          >
            Confirm New Password
          </label>
          <input
            id="confirm-password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            placeholder="Re-enter new password"
            className="h-[42px] w-full rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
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
  );
}
