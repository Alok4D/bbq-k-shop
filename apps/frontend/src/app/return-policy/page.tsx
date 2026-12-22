import type { Metadata } from "next";
import InfoPageShell from "@/components/common/InfoPageShell";
import ReturnPolicyView from "./_components/ReturnPolicyView";

export const metadata: Metadata = {
  title: "Return & Refund Policy | BBQ K Shop",
  description:
    "Damaged or wrong item? Report within 7 working days for hassle-free replacement or refund at BBQ K Shop.",
};

export default function ReturnPolicyPage() {
  return (
    <InfoPageShell
      breadcrumbLabel="Return & Refund"
      badge="7 Working Days Protection"
      titlePrefix="Return &"
      titleHighlight="Refund Policy"
      subtitle="Received a damaged, leaking, or wrong product? Report within 7 working days with an unboxing video and we will make it right quickly."
      metaNote="Updated: December 2026"
    >
      <ReturnPolicyView />
    </InfoPageShell>
  );
}
