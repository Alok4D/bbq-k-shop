"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, Check, ChevronDown } from "lucide-react";
import AdminPageHeader from "../../../../_components/AdminPageHeader";
import {
  DEFAULT_SELECTED_PERMISSIONS,
  PERMISSION_GROUPS,
} from "../../_components/adminsData";

interface AddedPerson {
  id: string;
  initials: string;
  name: string;
  phone: string;
  tags: string[];
}

export default function AddNewRolePage() {
  const router = useRouter();
  const [roleName, setRoleName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Active");
  const [showInList, setShowInList] = useState(true);
  const [headerSearch, setHeaderSearch] = useState("");
  const [range, setRange] = useState("Last 30 Days");

  const [personName, setPersonName] = useState("");
  const [personPhone, setPersonPhone] = useState("");
  const [personEmail, setPersonEmail] = useState("");
  const [people, setPeople] = useState<AddedPerson[]>([
    {
      id: "p1",
      initials: "FA",
      name: "Fatema Akter",
      phone: "01819-223344",
      tags: ["Orders", "Products", "Reports"],
    },
    {
      id: "p2",
      initials: "SR",
      name: "Sumaiya Rahman",
      phone: "01911-556677",
      tags: ["Orders", "Customers"],
    },
  ]);

  const [selectedPerms, setSelectedPerms] = useState<Set<string>>(
    () => new Set(DEFAULT_SELECTED_PERMISSIONS),
  );
  const [toast, setToast] = useState<string | null>(null);

  const togglePerm = (id: string) => {
    setSelectedPerms((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleGroupAll = (groupId: string) => {
    const group = PERMISSION_GROUPS.find((g) => g.id === groupId);
    if (!group) return;
    const allSelected = group.items.every((item) => selectedPerms.has(item.id));
    setSelectedPerms((prev) => {
      const next = new Set(prev);
      group.items.forEach((item) => {
        if (allSelected) next.delete(item.id);
        else next.add(item.id);
      });
      return next;
    });
  };

  const handleAddPerson = () => {
    const trimmed = personName.trim();
    if (!trimmed) return;
    const initials = trimmed
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() ?? "")
      .join("");
    setPeople((prev) => [
      ...prev,
      {
        id: `p-${Date.now()}`,
        initials: initials || "U",
        name: trimmed,
        phone: personPhone.trim() || "01XXX-XXXXXX",
        tags: ["Orders"],
      },
    ]);
    setPersonName("");
    setPersonPhone("");
    setPersonEmail("");
  };

  const handleCreate = () => {
    setToast(
      `Role "${roleName.trim() || "New Role"}" created with ${selectedPerms.size} permissions!`,
    );
    setTimeout(() => {
      setToast(null);
      router.push("/dashboard/admins/roles");
    }, 1200);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Add New Role"
        subtitle="Create a role and add people with specific access"
        searchQuery={headerSearch}
        onSearchChange={setHeaderSearch}
        searchPlaceholder="Search roles..."
        range={range}
        onRangeChange={setRange}
      />

      {toast && (
        <div
          role="status"
          className="rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]"
        >
          {toast}
        </div>
      )}

      {/* Top 2-Column Area */}
      <div className="grid grid-cols-1 items-start gap-[20px] xl:grid-cols-[minmax(0,764fr)_minmax(300px,340fr)]">
        <div className="flex flex-col gap-[20px]">
          {/* Role Information */}
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Role Information
            </h2>

            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Role Name <span className="text-[#F04438]">*</span>
              </span>
              <input
                type="text"
                value={roleName}
                onChange={(e) => setRoleName(e.target.value)}
                placeholder="e.g. Manager"
                className="h-[44px] rounded-[8px] border border-[#E7DEE3] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Description
              </span>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What this role is for..."
                className="h-[44px] rounded-[8px] border border-[#E7DEE3] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
          </section>

          {/* Add People */}
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Add People
            </h2>

            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
              <label className="flex flex-col gap-[7px]">
                <span className="text-[12.5px] font-medium text-[#292129]">
                  Full Name <span className="text-[#F04438]">*</span>
                </span>
                <input
                  type="text"
                  value={personName}
                  onChange={(e) => setPersonName(e.target.value)}
                  placeholder="Enter full name"
                  className="h-[44px] rounded-[8px] border border-[#E7DEE3] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-[7px]">
                <span className="text-[12.5px] font-medium text-[#292129]">
                  Phone Number <span className="text-[#F04438]">*</span>
                </span>
                <input
                  type="text"
                  value={personPhone}
                  onChange={(e) => setPersonPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="h-[44px] rounded-[8px] border border-[#E7DEE3] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Email
              </span>
              <input
                type="email"
                value={personEmail}
                onChange={(e) => setPersonEmail(e.target.value)}
                placeholder="Enter email address"
                className="h-[44px] rounded-[8px] border border-[#E7DEE3] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-[10px]">
              <p className="text-[12.5px] font-medium text-[#6B616B]">
                People added to this role
              </p>

              {people.map((person) => (
                <div
                  key={person.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[#F0E7EC] px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-[34px] shrink-0 items-center justify-center rounded-full bg-[#FDEFF6] text-[11.5px] font-semibold text-[#FF0080]">
                      {person.initials}
                    </span>
                    <div>
                      <p className="text-[13.5px] font-semibold text-[#292129]">
                        {person.name}
                      </p>
                      <p className="text-[11.5px] text-[#9E8C99]">
                        {person.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {person.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#FFF0F6] px-2.5 py-0.5 text-[11px] font-medium text-[#FF0080]"
                      >
                        {tag}
                      </span>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        setPeople((prev) =>
                          prev.filter((p) => p.id !== person.id),
                        )
                      }
                      className="cursor-pointer text-[12px] font-semibold text-[#F04438] hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleAddPerson}
              className="cursor-pointer self-start text-[12.5px] font-semibold text-[#FF0080] hover:underline"
            >
              + Add Another Person
            </button>
          </section>
        </div>

        {/* Right Rail */}
        <div className="flex flex-col gap-[16px]">
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Status &amp; Visibility
            </h2>
            <label className="flex flex-col gap-[6px]">
              <span className="text-[12px] font-medium text-[#6B616B]">
                Status
              </span>
              <div className="relative">
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="h-[42px] w-full cursor-pointer appearance-none rounded-[8px] border border-[#E7DEE3] bg-white pl-3 pr-9 text-[13.5px] focus:border-[#FF0080] focus:outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#9E8C99]" />
              </div>
            </label>

            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[#292129]">Show in Admin List</span>
              <button
                type="button"
                role="switch"
                aria-checked={showInList}
                aria-label="Show in Admin List"
                onClick={() => setShowInList((prev) => !prev)}
                className={`relative h-[22px] w-[40px] cursor-pointer rounded-full transition-colors ${
                  showInList ? "bg-[#FF0080]" : "bg-[#D9C7D1]"
                }`}
              >
                <span
                  className={`absolute top-[3px] size-[16px] rounded-full bg-white shadow-sm transition-transform ${
                    showInList ? "left-[21px]" : "left-[3px]"
                  }`}
                />
              </button>
            </div>
          </section>

          <button
            type="button"
            onClick={handleCreate}
            className="h-[44px] w-full cursor-pointer rounded-[10px] bg-[#FF0080] text-[14px] font-semibold text-white hover:bg-[#E00070]"
          >
            Create Role
          </button>

          <Link
            href="/dashboard/admins/roles"
            className="inline-flex h-[44px] w-full items-center justify-center rounded-[10px] border border-[#C7B8C1] bg-white text-[14px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
          >
            Cancel
          </Link>
        </div>
      </div>

      {/* Full Width Permissions Matrix */}
      <section className="flex flex-col gap-[20px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[18px] font-semibold text-[#292129]">
            Permissions
          </h2>
          <p className="text-[12.5px] font-medium text-[#6B616B]">
            {selectedPerms.size} permissions selected
          </p>
        </div>

        <div className="divide-y divide-[#F0E7EC]">
          {PERMISSION_GROUPS.map((group) => {
            const countInGroup = group.items.filter((i) =>
              selectedPerms.has(i.id),
            ).length;
            const allSelected = countInGroup === group.items.length;
            return (
              <div key={group.id} className="py-[18px] first:pt-0 last:pb-0">
                <div className="mb-[14px] flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-[14.5px] font-semibold text-[#292129]">
                        {group.title}
                      </h3>
                      <span className="text-[12px] font-semibold text-[#FF0080]">
                        {countInGroup}/{group.items.length}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#9E8C99]">
                      {group.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleGroupAll(group.id)}
                    className="cursor-pointer text-[12px] font-semibold text-[#FF0080] hover:underline"
                  >
                    {allSelected ? "Deselect all" : "Select all"}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
                  {group.items.map((item) => {
                    const checked = selectedPerms.has(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => togglePerm(item.id)}
                        className="flex cursor-pointer items-start gap-[10px] text-left"
                      >
                        <span
                          className={`mt-0.5 flex size-[17px] shrink-0 items-center justify-center rounded-[5px] border transition-colors ${
                            checked
                              ? "border-[#FF0080] bg-[#FF0080] text-white"
                              : "border-[#C7B8C1] bg-white"
                          }`}
                        >
                          {checked && <Check className="size-3 stroke-[3]" />}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[13px] font-semibold text-[#292129]">
                              {item.title}
                            </span>
                            {item.sensitive && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF8E8] px-2 py-0.5 text-[10.5px] font-semibold text-[#B45309]">
                                <AlertTriangle className="size-2.5" />
                                Sensitive
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-[11.5px] leading-snug text-[#9E8C99]">
                            {item.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
