import Link from "next/link";
import {
  INVENTORY_ALERTS,
  TOP_CUSTOMERS,
  TOP_SELLING_PRODUCTS,
} from "./dashboardData";

export default function DashboardBottomWidgets() {
  return (
    <div className="grid grid-cols-1 gap-[20px] xl:grid-cols-3">
      {/* Top selling products */}
      <section className="flex flex-col gap-[12px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-[2px]">
            <h2 className="text-[16px] font-semibold leading-normal text-[#292129]">
              Top selling products
            </h2>
            <p className="text-[12px] font-normal text-[#6B616B]">Today</p>
          </div>
          <Link
            href="/dashboard/reports/products"
            className="shrink-0 whitespace-nowrap text-[12px] font-medium text-[#FF0080] hover:underline"
          >
            Product report
          </Link>
        </div>

        <div className="flex flex-col gap-[12px]">
          {TOP_SELLING_PRODUCTS.map((product, idx) => (
            <div
              key={`${product.name}-${idx}`}
              className="flex items-center gap-[10px]"
            >
              <img
                src={product.image}
                alt={product.name}
                width={36}
                height={36}
                className="size-[36px] shrink-0 rounded-[8px] object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-medium leading-normal text-[#292129]">
                  {product.name}
                </p>
                <p className="text-[12px] font-normal leading-normal text-[#9E8C99]">
                  {product.sold}
                </p>
              </div>
              <p className="shrink-0 whitespace-nowrap text-[14px] font-semibold leading-normal text-[#292129]">
                {product.revenue}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Inventory alerts */}
      <section className="flex flex-col gap-[12px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-[2px]">
            <h2 className="text-[16px] font-semibold leading-normal text-[#292129]">
              Inventory alerts
            </h2>
            <p className="text-[12px] font-normal text-[#6B616B]">
              Stock at or below 5 units
            </p>
          </div>
          <Link
            href="/dashboard/reports/inventory"
            className="shrink-0 whitespace-nowrap text-[12px] font-medium text-[#FF0080] hover:underline"
          >
            Manage stock
          </Link>
        </div>

        <div className="flex items-center gap-[8px] rounded-[8px] bg-[#FDECEC] px-[12px] py-[10px]">
          <img
            src="/images/admin/alert-triangle.svg"
            alt=""
            width={15}
            height={15}
            className="size-[15px] shrink-0"
          />
          <p className="text-[12px] font-semibold leading-normal text-[#F04438]">
            {INVENTORY_ALERTS.length} products are out of stock
          </p>
        </div>

        <div className="flex flex-col gap-[12px]">
          {INVENTORY_ALERTS.map((item) => (
            <div key={item.name} className="flex items-center gap-[10px]">
              <img
                src={item.image}
                alt={item.name}
                width={36}
                height={36}
                className="size-[36px] shrink-0 rounded-[8px] object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-medium leading-normal text-[#292129]">
                  {item.name}
                </p>
                <p className="text-[12px] font-normal leading-normal text-[#9E8C99]">
                  {item.price}
                </p>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-[#FDECEC] px-[10px] py-[4px] text-[12px] font-semibold leading-normal text-[#F04438]">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Top customers */}
      <section className="flex flex-col gap-[12px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-[2px]">
            <h2 className="text-[16px] font-semibold leading-normal text-[#292129]">
              Top customers
            </h2>
            <p className="text-[12px] font-normal text-[#6B616B]">
              By spend · Today
            </p>
          </div>
          <Link
            href="/dashboard/customers"
            className="shrink-0 whitespace-nowrap text-[12px] font-medium text-[#FF0080] hover:underline"
          >
            All customers
          </Link>
        </div>

        <div className="flex flex-col gap-[12px]">
          {TOP_CUSTOMERS.map((customer) => (
            <div key={customer.name} className="flex items-center gap-[10px]">
              <div className="flex size-[36px] shrink-0 items-center justify-center rounded-full bg-[#FDEFF6]">
                <span className="text-[12px] font-semibold leading-normal text-[#FF0080]">
                  {customer.initials}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-medium leading-normal text-[#292129]">
                  {customer.name}
                </p>
                <p className="text-[12px] font-normal leading-normal text-[#9E8C99]">
                  Total Orders: {customer.orders}
                </p>
              </div>
              <p className="shrink-0 whitespace-nowrap text-[14px] font-semibold leading-normal text-[#292129]">
                {customer.spend}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
