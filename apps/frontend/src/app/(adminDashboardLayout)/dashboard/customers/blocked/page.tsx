import AdminPageHeader from "../../../_components/AdminPageHeader";
import CustomerKpiRow from "../_components/CustomerKpiRow";
import CustomersTable from "../_components/CustomersTable";
import { BLOCKED_CUSTOMERS } from "../_components/customersData";

export default function BlockedCustomersPage() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Blocked Customers"
        subtitle="These customers cannot place new orders"
        showControls={false}
      />

      <CustomerKpiRow
        items={[
          { label: "Blocked Customers", value: "100" },
          { label: "High Risk", value: "38" },
          { label: "Blocked This Month", value: "6" },
        ]}
      />

      <CustomersTable
        mode="blocked"
        initialCustomers={BLOCKED_CUSTOMERS}
        totalSummary="100 blocked customers"
      />
    </div>
  );
}
