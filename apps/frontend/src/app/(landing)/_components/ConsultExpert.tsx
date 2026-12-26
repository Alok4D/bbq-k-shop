import Link from "next/link";
import Image from "next/image";

interface ConsultExpertProps {
  appointmentHref?: string;
}

export default function ConsultExpert({
  appointmentHref = "/appointment",
}: ConsultExpertProps) {
  return (
    <section className="w-full bg-white py-4 sm:py-8 lg:py-10">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="relative overflow-hidden rounded-2xl bg-[#f9e2e2] lg:min-h-[340px]">
          {/* Background Wave Texture */}
          <Image
            src="/images/consult-expert/consult-bg.png"
            alt=""
            fill
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="pointer-events-none object-cover object-[80%_center] lg:object-center"
          />

          {/* Soft Left White Glow for Text Readability */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-[72%] bg-gradient-to-r from-white/75 via-white/35 to-transparent lg:hidden"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute left-0 top-1/2 hidden h-[420px] w-[317px] -translate-y-1/2 bg-white blur-[120px] lg:block"
            aria-hidden="true"
          />

          {/* Mobile & Tablet Portrait Anchored Bottom-Right */}
          <div className="pointer-events-none absolute bottom-0 right-0.5 z-10 h-[178px] w-[145px] min-[390px]:h-[192px] min-[390px]:w-[156px] sm:right-3 sm:h-[256px] sm:w-[208px] lg:hidden">
            <Image
              src="/images/consult-expert/expert-portrait-mobile-leja.png"
              alt="Nusratun Nahar Leja - Beauty Expert"
              fill
              sizes="(max-width: 640px) 156px, 208px"
              className="object-contain object-bottom drop-shadow-[0_6px_14px_rgba(41,13,26,0.1)]"
            />
          </div>

          {/* Foreground Content */}
          <div className="relative z-20 flex flex-col items-start gap-2.5 px-4 py-4 sm:gap-4 sm:p-7 lg:min-h-[340px] lg:flex-row lg:items-end lg:gap-[50px] lg:px-[40px] lg:py-[36px] lg:pr-[390px] xl:gap-[70px] xl:pr-[420px]">
            {/* Left Group + Experience Badge */}
            <div className="flex w-full flex-col items-start gap-2.5 sm:gap-4 lg:contents">
              <div className="flex w-full flex-col items-start gap-2 sm:max-w-[554px] sm:gap-3.5 lg:gap-[28px]">
                <div className="flex w-full flex-col items-start gap-2 sm:gap-3 lg:gap-[20px]">
                  <h2 className="font-serif text-[20px] font-bold leading-[1.2] min-[390px]:text-[22px] sm:text-[32px] lg:text-[44px] lg:leading-[1.3]">
                    <span className="text-[#FF0080]">Consult with Beauty </span>
                    <span className="text-[#333333]">Expert</span>
                  </h2>

                  {/* Expert Name & Title */}
                  <div className="flex items-start gap-[6px] pr-[136px] min-[390px]:pr-[148px] sm:gap-[10px] sm:pr-[210px] lg:pr-0">
                    <div
                      className="h-[34px] w-[3px] shrink-0 rounded-r-[16px] bg-[#333333] sm:h-[52px] sm:w-[5px] lg:h-[66px] lg:w-[6px]"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-[2px] leading-[1.25] sm:gap-[4px] lg:gap-[6px] lg:leading-[1.3]">
                      <p className="text-[13px] font-medium text-[#FF0080] min-[390px]:text-[14px] sm:text-[22px] lg:text-[28px]">
                        Nusratun Nahar Leja
                      </p>
                      <p className="text-[10.5px] font-normal text-[#333333] min-[390px]:text-[11.5px] sm:text-[14px] lg:text-[16px]">
                        Managing Director, BBQ K Shop
                      </p>
                    </div>
                  </div>
                </div>

                {/* Subtext + Desktop CTA */}
                <div className="flex max-w-[195px] flex-col items-start gap-[12px] min-[390px]:max-w-[215px] sm:max-w-[340px] lg:max-w-[350px]">
                  <p className="text-[11px] leading-[1.35] text-[#333333]/80 sm:text-[13px] lg:text-[14px] lg:leading-[1.3]">
                    Personalized skin &amp; hair solutions tailored just for
                    you.
                  </p>

                  <Link
                    href={appointmentHref}
                    className="hidden h-[48px] items-center gap-[8px] rounded-[48px] bg-[#FF0080] px-[26px] text-[16px] font-medium leading-[1.3] text-white transition-colors hover:bg-[#E00874] lg:inline-flex"
                  >
                    <span className="whitespace-nowrap">
                      Book Your Appointment Now
                    </span>
                    <span className="inline-flex size-[20px] shrink-0 items-center justify-center">
                      <img
                        src="/images/consult-expert/arrow-right.svg"
                        alt=""
                        width={12}
                        height={14}
                        className="-rotate-90"
                      />
                    </span>
                  </Link>
                </div>
              </div>

              {/* Experience & Rating Card (compact horizontal pill on mobile, vertical card on desktop) */}
              <div className="flex shrink-0 items-center rounded-[10px] bg-white px-2.5 py-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.06)] sm:px-3.5 sm:py-2 lg:rounded-[12px] lg:px-[40px] lg:py-[16px] lg:shadow-none">
                <div className="flex flex-row items-center gap-2 sm:gap-2.5 lg:w-[88px] lg:flex-col lg:gap-[6px]">
                  <div className="flex size-[26px] shrink-0 items-center justify-center rounded-full bg-[#FF0080]/10 sm:size-[32px] lg:size-[48px]">
                    <img
                      src="/images/consult-expert/experience-icon.svg"
                      alt=""
                      className="size-[14px] sm:size-[17px] lg:size-[24px]"
                    />
                  </div>

                  <div className="flex flex-col items-start gap-[2px] lg:w-full lg:items-center lg:gap-[8px]">
                    <div className="flex flex-row items-baseline gap-1 whitespace-nowrap leading-[1.2] lg:flex-col lg:items-center lg:gap-[4px] lg:leading-[1.3]">
                      <p className="text-[11px] font-medium text-[#FF0080] sm:text-[13px] lg:text-center lg:text-[14px]">
                        10+Years
                      </p>
                      <p className="text-[10px] font-normal text-[#333333]/80 sm:text-[11.5px] lg:text-[14px]">
                        Experienced
                      </p>
                    </div>

                    <div
                      className="flex items-center gap-[2px]"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, index) => (
                        <img
                          key={index}
                          src="/images/consult-expert/star.svg"
                          alt=""
                          className="size-[10px] sm:size-[12px] lg:size-[15px]"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile & Tablet Pill CTA */}
            <Link
              href={appointmentHref}
              className="inline-flex h-[36px] w-fit items-center gap-[6px] rounded-[48px] bg-[#FF0080] px-4 text-[12px] font-medium leading-[1.3] text-white transition-colors hover:bg-[#E00874] sm:h-[42px] sm:px-6 sm:text-[14px] lg:hidden"
            >
              <span className="whitespace-nowrap">
                Book Your Appointment Now
              </span>
              <span className="inline-flex size-[16px] shrink-0 items-center justify-center sm:size-[20px]">
                <img
                  src="/images/consult-expert/arrow-right.svg"
                  alt=""
                  width={12}
                  height={14}
                  className="-rotate-90"
                />
              </span>
            </Link>
          </div>

          {/* Desktop Right Portrait */}
          <div className="pointer-events-none hidden lg:block lg:absolute lg:right-[20px] lg:top-[-14px] lg:h-[353px] lg:w-[372px] xl:right-[40px]">
            <Image
              src="/images/consult-expert/expert-portrait.png"
              alt="Nusratun Nahar Leja - Beauty Expert"
              fill
              sizes="372px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
