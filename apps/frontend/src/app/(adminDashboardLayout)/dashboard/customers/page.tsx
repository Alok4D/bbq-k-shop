import AdminPageHeader from "../../_components/AdminPageHeader";
import CustomerKpiRow from "./_components/CustomerKpiRow";
import CustomersTable from "./_components/CustomersTable";
import { ALL_CUSTOMERS } from "./_components/customersData";

export default function CustomersPage() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Customers"
        subtitle="All customers who ordered from your shop"
        showControls={false}
      />

      <CustomerKpiRow
        items={[
          { label: "Total Customers", value: "3,842" },
          { label: "New This Month", value: "214" },
          { label: "Blocked Customers", value: "100" },
        ]}
      />

      <CustomersTable
        mode="all"
        initialCustomers={ALL_CUSTOMERS}
        totalSummary="3,842 customers"
        showEmailFilter
        showAddButton
      />
    </div>
  );
}
