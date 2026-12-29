"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, Plus, Search } from "lucide-react";
import AdminPageHeader from "../../../_components/AdminPageHeader";
import { ADMIN_ROLES } from "../_components/adminsData";

export default function RolesAndPermissionsPage() {
  const [headerSearch, setHeaderSearch] = useState("");
  const [peopleSearch, setPeopleSearch] = useState("");
  const [range, setRange] = useState("Last 30 Days");

  const q = (peopleSearch || headerSearch).trim().toLowerCase();

  const filteredRoles = useMemo(() => {
    if (!q) return ADMIN_ROLES;
    return ADMIN_ROLES.map((role) => {
      if (role.name.toLowerCase().includes(q)) return role;
      const members = role.members.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.email.toLowerCase().includes(q) ||
          m.phone.includes(q),
      );
      return { ...role, members };
    }).filter((role) => role.members.length > 0);
  }, [q]);

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Roles & Permissions"
        subtitle="Manage roles and what each person can access"
        searchQuery={headerSearch}
        onSearchChange={setHeaderSearch}
        searchPlaceholder="Search roles..."
        range={range}
        onRangeChange={setRange}
      />

      {/* KPI Row */}
      <section className="grid grid-cols-1 gap-[16px] sm:grid-cols-3">
        {[
          { label: "Total Roles", value: "5" },
          { label: "Total People", value: "9" },
          { label: "Active Sessions", value: "6" },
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

      {/* Toolbar */}
      <div className="flex flex-col gap-[12px] sm:flex-row sm:items-center">
        <div className="flex h-[44px] flex-1 items-center gap-2.5 rounded-[8px] border border-[#E7DEE3] bg-white px-[15px] focus-within:border-[#FF0080]">
          <Search className="size-4 shrink-0 text-[#9E8C99]" />
          <input
            type="text"
            value={peopleSearch}
            onChange={(e) => setPeopleSearch(e.target.value)}
            placeholder="Search people or roles..."
            className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:outline-none"
          />
        </div>

        <Link
          href="/dashboard/admins/roles/new"
          className="inline-flex h-[44px] shrink-0 items-center justify-center gap-2 rounded-[8px] bg-[#FF0080] px-[22px] text-[13.5px] font-semibold text-white hover:bg-[#E00070]"
        >
          <Plus className="size-4" />
          Add New Role
        </Link>
      </div>

      {/* Role Cards */}
      <div className="flex flex-col gap-[20px]">
        {filteredRoles.map((role) => (
          <section
            key={role.id}
            className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white"
          >
            <div className="flex items-center justify-between gap-3 px-[22px] py-[16px]">
              <div className="flex items-center gap-[10px]">
                <h2 className="text-[17px] font-semibold text-[#292129]">
                  {role.name}
                </h2>
                <span className="rounded-full bg-[#FFE6F2] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#FF0080]">
                  {role.countLabel}
                </span>
              </div>

              <Link
                href="/dashboard/admins/roles/new"
                className="inline-flex h-[32px] items-center rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[12.5px] font-semibold text-[#FF0080] hover:border-[#FF0080] hover:bg-[#FFF8FB]"
              >
                Edit Role
              </Link>
            </div>

            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-y border-[#F0E7EC] bg-[#FCF8FA] text-[11px] font-semibold uppercase tracking-wide text-[#9E8C99]">
                    <th className="px-[22px] py-[10px]">Name</th>
                    <th className="px-3 py-[10px]">Phone</th>
                    <th className="px-3 py-[10px]">Email</th>
                    <th className="px-3 py-[10px]">Access</th>
                    <th className="px-[22px] py-[10px] text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0E7EC] text-[13px]">
                  {role.members.map((member) => (
                    <tr
                      key={member.id}
                      className="transition-colors hover:bg-[#FCF8FA]"
                    >
                      <td className="px-[22px] py-[12px]">
                        <div className="flex items-center gap-[12px]">
                          <span className="flex size-[34px] shrink-0 items-center justify-center rounded-full bg-[#FDEFF6] text-[11.5px] font-semibold text-[#FF0080]">
                            {member.initials}
                          </span>
                          <span className="font-semibold text-[#292129]">
                            {member.name}
                          </span>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-3 py-[12px] text-[#292129]">
                        {member.phone}
                      </td>
                      <td className="whitespace-nowrap px-3 py-[12px] text-[#292129]">
                        {member.email}
                      </td>
                      <td className="px-3 py-[12px]">
                        {member.fullAccess ? (
                          <span className="inline-flex rounded-full bg-[#FF0080] px-3 py-1 text-[11.5px] font-semibold text-white">
                            Full Access
                          </span>
                        ) : (
                          <div className="flex flex-wrap items-center gap-[6px]">
                            {member.accessTags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full bg-[#FFF0F6] px-2.5 py-0.5 text-[11.5px] font-medium text-[#FF0080]"
                              >
                                {tag}
                              </span>
                            ))}
                            {member.extraCount && (
                              <span className="text-[11.5px] font-medium text-[#6B616B]">
                                +{member.extraCount} more
                              </span>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-[22px] py-[12px] text-right">
                        <button
                          type="button"
                          className="inline-flex h-[32px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[#C7B8C1] bg-white px-3 text-[12.5px] font-medium text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                        >
                          Actions
                          <ChevronDown className="size-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
