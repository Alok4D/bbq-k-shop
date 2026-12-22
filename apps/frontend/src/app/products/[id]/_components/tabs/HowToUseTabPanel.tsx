import { HOW_TO_USE_STEPS, HOW_TO_USE_TIP } from "./productTabData";

export default function HowToUseTabPanel() {
  return (
    <div className="flex flex-col gap-[20px] sm:gap-[24px]">
      <div className="flex flex-col gap-[16px] sm:gap-[20px]">
        <h3 className="text-[18px] font-medium leading-[1.4] text-[#333333] sm:text-[20px]">
          How to Use
        </h3>

        <div className="flex flex-col gap-[20px] sm:gap-[24px]">
          {HOW_TO_USE_STEPS.map((item) => (
            <div key={item.step} className="flex items-start gap-[12px]">
              <span className="flex size-[24px] shrink-0 items-center justify-center rounded-[40px] bg-[#FF0080] text-[14px] font-medium leading-none text-white sm:text-[16px]">
                {item.step}
              </span>

              <div className="flex max-w-[700px] flex-col gap-[6px] sm:gap-[10px]">
                <h4 className="text-[15px] font-medium leading-[1.4] text-[#333333] sm:text-[16px]">
                  {item.title}
                </h4>
                <p className="text-[13.5px] font-normal leading-[1.4] text-[#333333]/80 sm:text-[14px]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pro Tip Callout Banner (Figma 203:833) */}
      <div className="flex items-center gap-[12px] rounded-[8px] bg-[#FFE6F3] px-[16px] py-[14px] sm:px-[20px] sm:py-[16px]">
        <img
          src="/images/products/tab-bolt.svg"
          alt=""
          width={24}
          height={24}
          className="size-[24px] shrink-0"
        />
        <p className="text-[14px] font-medium leading-[1.4] text-[#333333] sm:text-[16px]">
          {HOW_TO_USE_TIP}
        </p>
      </div>
    </div>
  );
}
