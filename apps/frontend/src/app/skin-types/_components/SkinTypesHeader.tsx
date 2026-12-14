import React from "react";

export function SkinTypesHeader() {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-[26px] font-medium leading-[1.2] tracking-normal text-[#333333] sm:text-[34px] lg:text-[40px]">
        <span>Shop by </span>
        <span className="text-[#FF0080]">Skin Type</span>
      </h1>
      <p className="text-[14px] font-normal leading-[1.45] text-[#888888] sm:text-[16px]">
        Choose your skin type to see products made for you.
      </p>
    </div>
  );
}
