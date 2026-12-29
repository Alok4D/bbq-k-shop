import AdminPageHeader from "../../../_components/AdminPageHeader";
import CustomerKpiRow from "../_components/CustomerKpiRow";
import CustomersTable from "../_components/CustomersTable";
import { ALL_CUSTOMERS } from "../_components/customersData";

export default function TopCustomersPage() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Top Customers"
        subtitle="Ranked by total spend · All time"
        showControls={false}
      />

      <CustomerKpiRow
        items={[
          { label: "Top Customer", value: "Nusrat Jahan" },
          { label: "Highest Total Spend", value: "৳ 38,450" },
          { label: "Repeat Buyers", value: "68%" },
        ]}
      />

      <CustomersTable
        mode="top"
        initialCustomers={ALL_CUSTOMERS}
        totalSummary="3,842 customers"
      />
    </div>
  );
}
