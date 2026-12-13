import Image from "next/image";

export interface StoreLocationItem {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  address: string;
  phone: string;
  hours: string;
  image: string;
  mapsUrl: string;
}

const STORE_LOCATIONS: StoreLocationItem[] = [
  {
    id: "dhanmondi-1",
    name: "Dhanmondi",
    subtitle: "Flagship Store · Dhaka",
    badge: "Flagship",
    address: "House 52, Road 3A, Dhanmondi, Dhaka 1209",
    phone: "01755-6465496",
    hours: "Open Daily: 10:00 AM – 9:00 PM",
    image: "/images/stores/store-dhanmondi.png",
    mapsUrl:
      "https://maps.google.com/?q=House+52+Road+3A+Dhanmondi+Dhaka+1209",
  },
  {
    id: "dhanmondi-2",
    name: "Dhanmondi",
    subtitle: "Flagship Store · Dhaka",
    badge: "Flagship",
    address: "House 52, Road 3A, Dhanmondi, Dhaka 1209",
    phone: "01755-6465496",
    hours: "Open Daily: 10:00 AM – 9:00 PM",
    image: "/images/stores/store-dhanmondi.png",
    mapsUrl:
      "https://maps.google.com/?q=House+52+Road+3A+Dhanmondi+Dhaka+1209",
  },
  {
    id: "dhanmondi-3",
    name: "Dhanmondi",
    subtitle: "Flagship Store · Dhaka",
    badge: "Flagship",
    address: "House 52, Road 3A, Dhanmondi, Dhaka 1209",
    phone: "01755-6465496",
    hours: "Open Daily: 10:00 AM – 9:00 PM",
    image: "/images/stores/store-dhanmondi.png",
    mapsUrl:
      "https://maps.google.com/?q=House+52+Road+3A+Dhanmondi+Dhaka+1209",
  },
  {
    id: "dhanmondi-4",
    name: "Dhanmondi",
    subtitle: "Flagship Store · Dhaka",
    badge: "Flagship",
    address: "House 52, Road 3A, Dhanmondi, Dhaka 1209",
    phone: "01755-6465496",
    hours: "Open Daily: 10:00 AM – 9:00 PM",
    image: "/images/stores/store-dhanmondi.png",
    mapsUrl:
      "https://maps.google.com/?q=House+52+Road+3A+Dhanmondi+Dhaka+1209",
  },
];

interface StoreLocationsSectionProps {
  showHeading?: boolean;
  stores?: StoreLocationItem[];
}

export default function StoreLocationsSection({
  showHeading = true,
  stores = STORE_LOCATIONS,
}: StoreLocationsSectionProps) {
  return (
    <div className="flex flex-col gap-[24px] sm:gap-[28px]">
      {showHeading && (
        <div className="flex flex-col gap-[6px] sm:gap-[8px]">
          <h2 className="text-[24px] font-bold leading-normal text-[#292129] sm:text-[32px] sm:font-semibold sm:text-[#333333]">
            Store Locations
          </h2>
          <p className="text-[13px] font-normal leading-normal text-[#6B616B] sm:text-[14px]">
            Our shop location
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 md:gap-[24px]">
        {stores.map((store) => (
          <article
            key={store.id}
            className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[18px] sm:p-[24px]"
          >
            {/* Store Photo */}
            <div className="relative aspect-[578/300] w-full overflow-hidden rounded-[12px] bg-[#F2E5EB]">
              <Image
                src={store.image}
                alt={`${store.name} — ${store.subtitle}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Store Header & Address */}
            <div className="flex flex-col gap-[14px] sm:gap-[16px]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-[12px]">
                  <div className="flex size-[44px] shrink-0 items-center justify-center rounded-[10px] bg-[#FDEFF6]">
                    <img
                      src="/images/stores/location.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="size-[20px]"
                    />
                  </div>
                  <div className="min-w-0 leading-normal">
                    <h3 className="truncate text-[17px] font-medium text-[#292129] sm:text-[18px]">
                      {store.name}
                    </h3>
                    <p className="truncate text-[13px] font-normal text-[#6B616B] sm:text-[14px]">
                      {store.subtitle}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 rounded-[130px] bg-[#FF0080] px-[18px] py-[6px] text-[13px] font-normal leading-[1.3] text-white sm:px-[20px] sm:text-[14px]">
                  {store.badge}
                </span>
              </div>

              <p className="text-[14px] font-normal leading-normal text-[#6B616B] sm:text-[16px]">
                {store.address}
              </p>
            </div>

            <hr className="border-[#E7DEE3]" />

            {/* Phone & Hours */}
            <div className="flex flex-col gap-[12px] sm:gap-[14px]">
              <div className="flex items-center gap-[10px] text-[14px] font-normal text-[#333333] sm:text-[16px]">
                <img
                  src="/images/stores/call.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="size-[20px] shrink-0"
                />
                <a
                  href={`tel:${store.phone.replace(/[^0-9+]/g, "")}`}
                  className="transition-colors hover:text-[#FF0080]"
                >
                  {store.phone}
                </a>
              </div>

              <div className="flex items-center gap-[10px] text-[14px] font-normal text-[#333333] sm:text-[16px]">
                <img
                  src="/images/stores/time.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="size-[20px] shrink-0"
                />
                <span>{store.hours}</span>
              </div>
            </div>

            <hr className="border-[#E7DEE3]" />

            {/* Get Directions */}
            <a
              href={store.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-[6px] text-[15px] font-medium text-[#FF0080] transition-opacity hover:opacity-80 sm:text-[16px]"
            >
              <span>Get Directions</span>
              <span className="inline-flex size-[20px] items-center justify-center">
                <img
                  src="/images/stores/arrow-right.svg"
                  alt=""
                  width={11}
                  height={14}
                  className="h-[13.75px] w-[11.29px] -rotate-90"
                />
              </span>
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
