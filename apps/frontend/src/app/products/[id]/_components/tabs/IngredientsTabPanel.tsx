import { KEY_INGREDIENTS } from "./productTabData";

export default function IngredientsTabPanel() {
  return (
    <div className="flex flex-col gap-[20px] sm:gap-[24px]">
      <h3 className="text-[18px] font-medium leading-[1.4] text-[#333333] sm:text-[20px]">
        Key Ingredients
      </h3>

      <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2 md:gap-x-[24px] md:gap-y-[20px]">
        {KEY_INGREDIENTS.map((item) => (
          <div
            key={item.name}
            className="flex items-start gap-[12px] rounded-[8px] bg-[#FFE6F3] p-[14px] sm:p-[16px]"
          >
            <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[8px] bg-white p-[8px]">
              <img
                src="/images/products/tab-bolt.svg"
                alt=""
                width={24}
                height={24}
                className="size-[24px] shrink-0"
              />
            </span>

            <div className="flex min-w-0 flex-col gap-[6px]">
              <h4 className="text-[15px] font-medium leading-[1.4] text-[#333333] sm:text-[16px]">
                {item.name}
              </h4>
              <p className="text-[13.5px] font-normal leading-[1.35] text-[#333333]/80 sm:text-[14px]">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
