import type { Metadata } from "next";
import InfoPageShell from "@/components/common/InfoPageShell";
import TrackOrderView from "./_components/TrackOrderView";

export const metadata: Metadata = {
  title: "Track Order | BBQ K Shop",
  description:
    "Track your BBQ K Shop Korean skincare parcel status in real time using your Order ID.",
};

export default function TrackOrderPage() {
  return (
    <InfoPageShell
      breadcrumbLabel="Track Order"
      badge="Live Dispatch Status"
      titlePrefix="Track Your"
      titleHighlight="Order"
      subtitle="Enter your BBQ K Shop Order ID (e.g. GMK-009715) to view packing, courier handoff, and delivery progress."
    >
      <TrackOrderView />
    </InfoPageShell>
  );
}
