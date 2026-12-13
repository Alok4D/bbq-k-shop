import Image from "next/image";

export interface OrderSummaryItem {
  id: string;
  name: string;
  size: string;
  quantity: number;
  price: number;
  image: string;
}

export interface OrderSummaryData {
  orderId: string;
  customer: {
    name: string;
    address: string;
    phone: string;
  };
  items: OrderSummaryItem[];
  productPrice: number;
  discount: number;
  winterMegaSaleDiscount: number;
  deliveryCharge: number;
  totalPayable: number;
}

interface OrderSummarySidebarProps {
  order: OrderSummaryData;
  paidAmount: number;
}

export default function OrderSummarySidebar({
  order,
  paidAmount,
}: OrderSummarySidebarProps) {
  const dueAmount = Math.max(0, order.totalPayable - paidAmount);

  return (
    <aside className="flex w-full shrink-0 flex-col gap-[13px] rounded-[12px] border border-[#E7DEE3] bg-white p-5 sm:p-[26px] lg:w-[500px]">
      {/* Customer Address */}
      <div className="flex items-center gap-[12px]">
        <div className="flex size-[40px] shrink-0 items-center justify-center rounded-full bg-[#FDEFF6]">
          <img
            src="/images/order/pin.svg"
            alt=""
            width={18}
            height={18}
            className="size-[18px]"
          />
        </div>
        <div className="min-w-0 leading-normal">
          <p className="text-[15px] font-semibold text-[#292129]">
            {order.customer.name}
          </p>
          <p className="truncate text-[12.5px] font-normal text-[#6B616B]">
            {order.customer.address},
          </p>
          <p className="text-[12.5px] font-normal text-[#6B616B]">
            {order.customer.phone}
          </p>
        </div>
      </div>

      <hr className="border-[#E7DEE3]" />

      {/* Items Header */}
      <p className="text-[11.5px] font-medium tracking-[1px] text-[#9E8C99]">
        ITEMS ({order.items.length})
      </p>

      {/* Item Rows */}
      <div className="flex flex-col gap-3">
        {order.items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-[12px]"
          >
            <div className="relative size-[52px] shrink-0 overflow-hidden rounded-[8px] bg-[#F2E5EB]">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="52px"
                className="object-cover"
              />
            </div>

            <div className="min-w-0 flex-1 leading-normal">
              <p className="truncate text-[13.5px] font-medium text-[#292129]">
                {item.name}
              </p>
              <p className="mt-[3px] text-[12px] font-normal text-[#9E8C99]">
                Qty: {item.quantity} · {item.size}
              </p>
            </div>

            <span className="shrink-0 text-[14px] font-semibold text-[#292129]">
              ৳ {item.price}
            </span>
          </div>
        ))}
      </div>

      <hr className="border-[#E7DEE3]" />

      {/* Order Summary Breakdown */}
      <p className="text-[11.5px] font-medium tracking-[1px] text-[#9E8C99]">
        ORDER SUMMARY
      </p>

      <div className="flex flex-col gap-[10px] text-[13.5px]">
        <div className="flex items-center justify-between">
          <span className="text-[#333333]">Product Price</span>
          <span className="font-medium text-[#292129]">
            ৳ {order.productPrice}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-[#333333]">Discount</span>
          <span className="font-medium text-[#2FA84F]">
            - ৳ {order.discount}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-[#333333]">
            Offer Discount (Winter Mega Sale)
          </span>
          <span className="font-medium text-[#2FA84F]">
            - ৳ {order.winterMegaSaleDiscount}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-[#333333]">Delivery Charge</span>
          <span className="font-medium text-[#292129]">
            ৳ {order.deliveryCharge}
          </span>
        </div>
      </div>

      <hr className="border-[#E7DEE3]" />

      {/* Total, Paid, Due */}
      <div className="flex flex-col gap-[10px]">
        <div className="flex items-center justify-between">
          <span className="text-[15.5px] font-semibold text-[#292129]">
            Total
          </span>
          <span className="text-[19px] font-bold text-[#FF0080]">
            ৳ {order.totalPayable}
          </span>
        </div>

        <div className="flex items-center justify-between text-[13.5px]">
          <span className="text-[#333333]">Paid</span>
          <span className="font-medium text-[#2FA84F]">৳ {paidAmount}</span>
        </div>

        <div className="flex items-center justify-between text-[13.5px]">
          <span className="text-[#333333]">Due</span>
          <span className="font-medium text-[#F04438]">৳ {dueAmount}</span>
        </div>
      </div>

      {/* COD Badge */}
      <div className="flex items-center gap-[7px] py-[2px]">
        <img
          src="/images/order/cod.svg"
          alt=""
          width={15}
          height={15}
          className="size-[15px]"
        />
        <span className="text-[13px] font-normal text-[#9E8C99]">
          {dueAmount === 0 ? "Paid in Full" : "COD"}
        </span>
      </div>
    </aside>
  );
}
