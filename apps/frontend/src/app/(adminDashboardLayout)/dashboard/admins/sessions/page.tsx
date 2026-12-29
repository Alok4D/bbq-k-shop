"use client";

import { useMemo, useState } from "react";
import { Info } from "lucide-react";
import AdminPageHeader from "../../../_components/AdminPageHeader";
import {
  INITIAL_SESSIONS,
  type AdminSessionRow,
} from "../_components/adminsData";

export default function AdminSessionsPage() {
  const [sessions, setSessions] = useState<AdminSessionRow[]>(INITIAL_SESSIONS);
  const [searchQuery, setSearchQuery] = useState("");
  const [range, setRange] = useState("Last 30 Days");
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return q
      ? sessions.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.email.toLowerCase().includes(q) ||
            s.location.toLowerCase().includes(q) ||
            s.device.toLowerCase().includes(q),
        )
      : sessions;
  }, [sessions, searchQuery]);

  const handleRevoke = (row: AdminSessionRow) => {
    setSessions((prev) => prev.filter((s) => s.id !== row.id));
    setToast(`Session for ${row.name} has been revoked.`);
    setTimeout(() => setToast(null), 2400);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Admin Sessions"
        subtitle="Manage active admin login sessions"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search admins..."
        range={range}
        onRangeChange={setRange}
      />

      {/* 3 KPI Cards */}
      <section className="grid grid-cols-1 gap-[16px] sm:grid-cols-3">
        {[
          { label: "Active Sessions", value: String(sessions.length) },
          { label: "Admins Online", value: String(Math.min(3, sessions.length)) },
          { label: "Total Admins", value: "6" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col gap-[6px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]"
          >
            <p className="text-[12.5px] font-normal text-[#6B616B]">
              {stat.label}
            </p>
            <p className="text-[26px] font-semibold leading-tight text-[#292129]">
              {stat.value}
            </p>
          </div>
        ))}
      </section>

      {/* Info Banner */}
      <div className="flex items-center gap-[10px] rounded-[10px] border border-[#F5D0E0] bg-[#FFF0F6] px-[16px] py-[11px] text-[13px] text-[#292129]">
        <Info className="size-4 shrink-0 text-[#FF0080]" />
        <p>
          Revoking a session will log that admin out from that device
          immediately.
        </p>
      </div>

      {toast && (
        <div
          role="status"
          className="rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-2.5 text-[13px] font-medium text-[#15803D]"
        >
          {toast}
        </div>
      )}

      {/* Sessions Table */}
      <section className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E7DEE3] bg-[#FAF4F7] text-[11px] font-semibold uppercase tracking-wide text-[#6B616B]">
                <th className="w-[50px] px-[20px] py-[13px]">No</th>
                <th className="px-3 py-[13px]">Admin</th>
                <th className="px-3 py-[13px]">Device</th>
                <th className="px-3 py-[13px]">IP Address</th>
                <th className="px-3 py-[13px]">Location</th>
                <th className="px-3 py-[13px]">Login Time</th>
                <th className="px-3 py-[13px]">Status</th>
                <th className="px-[20px] py-[13px] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E7EC] text-[13px]">
              {filtered.map((row, idx) => (
                <tr
                  key={row.id}
                  className="transition-colors hover:bg-[#FCF8FA]"
                >
                  <td className="px-[20px] py-[14px] text-[#6B616B]">
                    {idx + 1}
                  </td>
                  <td className="px-3 py-[14px]">
                    <div className="flex items-center gap-[12px]">
                      <span className="flex size-[36px] shrink-0 items-center justify-center rounded-full bg-[#FDEFF6] text-[12px] font-semibold text-[#FF0080]">
                        {row.initials}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#292129]">
                          {row.name}
                        </p>
                        <p className="truncate text-[12px] text-[#9E8C99]">
                          {row.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-[14px] text-[#292129]">
                    {row.device}
                  </td>
                  <td className="whitespace-nowrap px-3 py-[14px] text-[#292129]">
                    {row.ip}
                  </td>
                  <td className="whitespace-nowrap px-3 py-[14px] text-[#292129]">
                    {row.location}
                  </td>
                  <td className="whitespace-nowrap px-3 py-[14px] text-[#292129]">
                    {row.loginTime}
                  </td>
                  <td className="px-3 py-[14px]">
                    <span
                      className={`inline-flex rounded-full px-[12px] py-[4px] text-[12px] font-semibold leading-none ${
                        row.isCurrent
                          ? "bg-[#ECFDF3] text-[#15803D]"
                          : "bg-[#FFE6F2] text-[#FF0080]"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-[20px] py-[14px] text-right">
                    {row.isCurrent ? (
                      <span className="text-[12.5px] text-[#9E8C99]">
                        This device
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleRevoke(row)}
                        className="h-[32px] cursor-pointer rounded-[8px] border border-[#F04438] bg-white px-[14px] text-[12.5px] font-semibold text-[#F04438] transition-colors hover:bg-[#FEF2F2]"
                      >
                        Revoke
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#E7DEE3] px-[20px] py-[14px] text-[12.5px] text-[#6B616B]">
          Showing 1–{filtered.length} of {sessions.length} active sessions
        </div>
      </section>
    </div>
  );
}
