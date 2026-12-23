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
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="relative overflow-hidden rounded-[16px] bg-white lg:min-h-[340px] lg:bg-[#f9e2e2]">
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
            className="pointer-events-none absolute left-0 top-1/2 hidden h-[420px] w-[317px] -translate-y-1/2 bg-white blur-[120px] lg:block"
            aria-hidden="true"
          />

          {/* Mobile & Tablet Portrait Anchored Bottom-Right Behind CTA (Figma 767:4650) */}
          <div className="pointer-events-none absolute bottom-0 right-[-8px] z-10 h-[231px] w-[211px] overflow-hidden sm:right-2 sm:h-[275px] sm:w-[250px] lg:hidden">
            <img
              src="/images/consult-expert/expert-portrait-mobile.png"
              alt="Farzana Rahman - Beauty Expert"
              className="absolute left-[-6.97%] top-[-23.98%] h-[123.98%] w-[117.83%] max-w-none"
            />
          </div>

          {/* Foreground Content */}
          <div className="relative z-20 flex flex-col items-start gap-[26px] px-[20px] py-[28px] sm:p-8 lg:min-h-[340px] lg:flex-row lg:items-end lg:gap-[50px] xl:gap-[70px] lg:px-[40px] lg:py-[36px] lg:pr-[390px] xl:pr-[420px]">
            {/* Left Group + Experience Badge */}
            <div className="flex flex-col items-start gap-[20px] lg:contents">
              <div className="flex max-w-[284px] flex-col items-start gap-[14px] sm:max-w-[554px] sm:gap-[20px] lg:gap-[28px]">
                <div className="flex w-full flex-col items-start gap-[14px] sm:gap-[20px]">
                  <h2 className="font-serif text-[24px] font-bold leading-[1.3] sm:text-[36px] lg:text-[44px]">
                    <span className="text-[#FF0080]">Consult with Beauty </span>
                    <span className="text-[#333333]">Expert</span>
                  </h2>

                  {/* Expert Name & Title */}
                  <div className="flex items-start gap-[8px] sm:gap-[10px]">
                    <div
                      className="h-[45px] w-[4px] shrink-0 rounded-r-[16px] bg-[#333333] sm:h-[66px] sm:w-[6px]"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-[6px] leading-[1.3]">
                      <p className="text-[16px] font-medium text-[#FF0080] sm:text-[24px] lg:text-[28px]">
                        FARZANA RAHMAN
                      </p>
                      <p className="text-[14px] font-normal text-[#333333] sm:text-[16px]">
                        Managing Director, BBQ K Shop
                      </p>
                    </div>
                  </div>
                </div>

                {/* Subtext + Desktop CTA */}
                <div className="flex max-w-[350px] flex-col items-start gap-[12px]">
                  <p className="text-[14px] leading-[1.4] text-[#333333]/80 lg:leading-[1.3]">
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

              {/* Experience & Rating Card */}
              <div className="flex shrink-0 items-center rounded-[12px] bg-white px-[20px] py-[10px] shadow-2xs lg:px-[40px] lg:py-[16px] lg:shadow-none">
                <div className="flex w-[88px] flex-col items-center gap-[6px]">
                  <div className="flex size-[36px] items-center justify-center rounded-full bg-[#FF0080]/10 lg:size-[48px]">
                    <img
                      src="/images/consult-expert/experience-icon.svg"
                      alt=""
                      className="size-[20px] lg:size-[24px]"
                    />
                  </div>

                  <div className="flex w-full flex-col items-center gap-[8px]">
                    <div className="flex flex-col items-center gap-[4px] whitespace-nowrap leading-[1.3]">
                      <p className="text-center text-[14px] font-medium text-[#FF0080]">
                        10+Years
                      </p>
                      <p className="text-[12px] font-normal text-[#333333]/80 lg:text-[14px]">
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
                          className="size-[14px] lg:size-[15px]"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile / Tablet Overlapping Bottom Pill CTA (Figma 767:4680) */}
            <Link
              href={appointmentHref}
              className="inline-flex w-fit items-center gap-[6px] rounded-[48px] bg-[#FF0080] px-[26px] py-[12px] text-[14px] font-medium leading-[1.3] text-white transition-colors hover:bg-[#E00874] lg:hidden"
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

          {/* Desktop Right Portrait */}
          <div className="pointer-events-none hidden lg:block lg:absolute lg:right-[20px] xl:right-[40px] lg:top-[-14px] lg:h-[353px] lg:w-[372px]">
            <Image
              src="/images/consult-expert/expert-portrait.png"
              alt="Farzana Rahman - Beauty Expert"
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
